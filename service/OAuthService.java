package com.shopconnect.backend.auth.service;

import com.shopconnect.backend.auth.domain.OAuthAccount;
import com.shopconnect.backend.user.domain.Role;
import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.auth.dto.AuthResponse;
import com.shopconnect.backend.user.dto.UserResponse;
import com.shopconnect.backend.auth.repository.OAuthAccountRepository;
import com.shopconnect.backend.security.jwt.JwtService;
import com.shopconnect.backend.user.repository.UserRepository;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class OAuthService {

    private final UserRepository userRepository;
    private final OAuthAccountRepository oauthAccountRepository;
    private final JwtService jwtService;
    private final AuthService authService;

    @Value("${oauth2.google.client-id:${oauth.google.client-id:}}")
    private String googleClientId;

    @Value("${oauth2.facebook.client-id:${oauth.facebook.app-id:}}")
    private String facebookAppId;

    @Value("${oauth2.facebook.client-secret:${oauth.facebook.app-secret:}}")
    private String facebookAppSecret;

    @Value("${oauth2.github.client-id:}")
    private String githubClientId;

    @Value("${oauth2.github.client-secret:}")
    private String githubClientSecret;

    private GoogleIdTokenVerifier googleClient;

    @PostConstruct
    public void init() {
        googleClient = new GoogleIdTokenVerifier.Builder(
                new NetHttpTransport(), GsonFactory.getDefaultInstance())
                .setAudience(Collections.singletonList(googleClientId))
                .build();
    }

    @Transactional
    public AuthResponse processGoogleOAuth(String idTokenString) {
        try {
            GoogleIdToken idToken = googleClient.verify(idTokenString);
            if (idToken == null) throw new IllegalArgumentException("Invalid Google token");

            GoogleIdToken.Payload payload = idToken.getPayload();
            OAuthUserInfo info = OAuthUserInfo.builder()
                    .id(payload.getSubject())
                    .email(payload.getEmail())
                    .name((String) payload.get("name"))
                    .provider("google")
                    .build();

            return buildOAuthResponse(info);

        } catch (Exception e) {
            log.error("Google OAuth error", e);
            throw new IllegalArgumentException("Google authentication failed");
        }
    }

    @Transactional
    public AuthResponse processFacebookOAuth(String code) {
        RestTemplate rest = new RestTemplate();
        String tokenUrl = String.format(
                "https://graph.facebook.com/v18.0/oauth/access_token?client_id=%s&client_secret=%s&code=%s",
                facebookAppId, facebookAppSecret, code);

        @SuppressWarnings("unchecked")
        Map<String, Object> tokenResp = rest.getForObject(tokenUrl, Map.class);
        if (tokenResp == null || !tokenResp.containsKey("access_token")) {
            throw new IllegalArgumentException("Facebook token exchange failed");
        }

        String accessToken = (String) tokenResp.get("access_token");

        String userUrl = "https://graph.facebook.com/me?fields=id,name,email&access_token=" + accessToken;
        @SuppressWarnings("unchecked")
        Map<String, Object> userResp = rest.getForObject(userUrl, Map.class);
        if (userResp == null) throw new IllegalArgumentException("Facebook user info fetch failed");

        OAuthUserInfo info = OAuthUserInfo.builder()
                .id((String) userResp.get("id"))
                .email((String) userResp.get("email"))
                .name((String) userResp.get("name"))
                .provider("facebook")
                .build();

        return buildOAuthResponse(info);
    }

    @Transactional
    public AuthResponse processGithubOAuth(String code) {
        RestTemplate rest = new RestTemplate();
        String tokenUrl = String.format(
                "https://github.com/login/oauth/access_token?client_id=%s&client_secret=%s&code=%s",
                githubClientId, githubClientSecret, code);

        org.springframework.http.HttpHeaders headers = new org.springframework.http.HttpHeaders();
        headers.set("Accept", "application/json");
        org.springframework.http.HttpEntity<String> entity = new org.springframework.http.HttpEntity<>(headers);

        @SuppressWarnings("unchecked")
        Map<String, Object> tokenResp = rest.exchange(
                tokenUrl, org.springframework.http.HttpMethod.POST, entity, Map.class).getBody();

        if (tokenResp == null || !tokenResp.containsKey("access_token")) {
            throw new IllegalArgumentException("GitHub token exchange failed");
        }

        String accessToken = (String) tokenResp.get("access_token");

        headers.set("Authorization", "Bearer " + accessToken);
        entity = new org.springframework.http.HttpEntity<>(headers);

        @SuppressWarnings("unchecked")
        Map<String, Object> userResp = rest.exchange(
                "https://api.github.com/user", org.springframework.http.HttpMethod.GET, entity, Map.class).getBody();

        if (userResp == null) throw new IllegalArgumentException("GitHub user info fetch failed");

        String email = (String) userResp.get("email");
        if (email == null || email.isEmpty()) {
            @SuppressWarnings("unchecked")
            java.util.List<Map<String, Object>> emails = rest.exchange(
                    "https://api.github.com/user/emails", org.springframework.http.HttpMethod.GET, entity, java.util.List.class).getBody();
            if (emails != null && !emails.isEmpty()) {
                email = (String) emails.get(0).get("email");
            }
        }

        OAuthUserInfo info = OAuthUserInfo.builder()
                .id(String.valueOf(userResp.get("id")))
                .email(email)
                .name((String) userResp.get("name"))
                .provider("github")
                .build();

        return buildOAuthResponse(info);
    }

    @Transactional
    public User findOrCreateUser(OAuthUserInfo info) {
        return userRepository.findByEmail(info.getEmail())
                .orElseGet(() -> {
                    String fullName = info.getName() != null ? info.getName() : "";
                    String[] parts = fullName.split(" ", 2);
                    User newUser = User.builder()
                            .email(info.getEmail())
                            .firstName(parts.length > 0 ? parts[0] : fullName)
                            .lastName(parts.length > 1 ? parts[1] : null)
                            .name(fullName)
                            .role(Role.B2C_BUYER)
                            .isVerified(true)
                            .isActive(true)
                            .twoFactorEnabled(false)
                            .build();
                    return userRepository.save(newUser);
                });
    }

    private AuthResponse buildOAuthResponse(OAuthUserInfo info) {
        User user = findOrCreateUser(info);
        String accessToken = jwtService.generateToken(user,user.getId());
        String refreshToken = jwtService.generateRefreshToken(user,user.getId());

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .expiresIn(jwtService.getJwtExpiration())
                .user(UserResponse.builder()
                        .id(user.getId())
                        .email(user.getEmail())
                        .firstName(user.getFirstName())
                        .lastName(user.getLastName())
                        .name(user.getName())
                        .phone(user.getPhone())
                        .avatar(user.getAvatar())
                        .role(user.getRole().toString())
                        .emailVerified(user.isVerified())
                        .twoFactorEnabled(user.isTwoFactorEnabled())
                        .createdAt(user.getCreatedAt())
                        .build())
                .build();
    }

    @lombok.Data
    @lombok.Builder
    @lombok.NoArgsConstructor
    @lombok.AllArgsConstructor
    public static class OAuthUserInfo {
        private String id;
        private String email;
        private String name;
        private String provider;
    }
}
