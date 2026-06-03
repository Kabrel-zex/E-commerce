package com.shopconnect.backend.auth.service;

import com.shopconnect.backend.auth.domain.OtpCode;
import com.shopconnect.backend.auth.domain.OtpType;
import com.shopconnect.backend.auth.domain.RefreshToken;
import com.shopconnect.backend.auth.dto.*;
import com.shopconnect.backend.auth.repository.OtpRepository;
import com.shopconnect.backend.auth.repository.RefreshTokenRepository;
import com.shopconnect.backend.common.exception.ResourceNotFoundException;
import com.shopconnect.backend.notification.service.EmailService;
import com.shopconnect.backend.security.jwt.JwtService;
import com.shopconnect.backend.security.service.TokenBlacklistService;
import com.shopconnect.backend.user.domain.Role;
import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.user.dto.UserResponse;
import com.shopconnect.backend.user.dto.UserUpdateRequest;
import com.shopconnect.backend.user.mapper.UserMapper;
import com.shopconnect.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository           userRepository;
    private final OtpRepository            otpRepository;
    private final RefreshTokenRepository   refreshTokenRepository;
    private final PasswordEncoder          passwordEncoder;
    private final JwtService               jwtService;
    private final TokenBlacklistService    tokenBlacklistService;
    private final EmailService             emailService;
    private final UserMapper               userMapper;

    @Value("${jwt.expiration-ms:604800000}")
    private long accessTokenTtlMs;

    // ── Register ──────────────────────────────────────────────────────────────

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already in use");
        }
        Role role = Role.B2C_BUYER;
        if (request.getRole() != null) {
            role = switch (request.getRole()) {
                case "VENDOR" -> Role.VENDOR;
                case "ADMIN"  -> Role.ADMIN;
                case "B2B_BUYER" -> Role.B2B_BUYER;
                case "B2C_BUYER" -> Role.B2C_BUYER;
                default       -> Role.B2C_BUYER;
            };
        }
        String name = request.getFirstName() + (request.getLastName() != null ? " " + request.getLastName() : "");
        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .name(name)
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(role)
                .isActive(true)
                .isVerified(false)
                .twoFactorEnabled(false)
                .build();
        user = userRepository.save(user);
        sendOtp(user, OtpType.EMAIL_VERIFICATION);
        return buildAuthResponse(user);
    }

    // ── Login ─────────────────────────────────────────────────────────────────

    @Transactional
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials"));
        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new BadCredentialsException("Invalid credentials");
        }
        if (!user.isVerified()) {
            throw new IllegalStateException("Email not verified. Please check your inbox.");
        }
        if (!user.isActive()) {
            throw new IllegalStateException("Account is disabled.");
        }
        return buildAuthResponse(user);
    }

    // ── Refresh token (rotate) ────────────────────────────────────────────────

    @Transactional
    public RefreshTokenResponse refresh(RefreshTokenRequest request) {
        RefreshToken stored = refreshTokenRepository.findByToken(request.getRefreshToken())
                .orElseThrow(() -> new BadCredentialsException("Invalid refresh token"));
        if (stored.isRevoked()) {
            throw new BadCredentialsException("Refresh token has been revoked");
        }
        if (stored.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new BadCredentialsException("Refresh token has expired");
        }
        stored.setRevoked(true);
        refreshTokenRepository.save(stored);

        User user = stored.getUser();
        String newAccess  = jwtService.generateToken(user, user.getId());
        String newRefresh = jwtService.generateRefreshToken(user, user.getId());
        persistRefreshToken(user, newRefresh);
        return RefreshTokenResponse.builder()
                .accessToken(newAccess)
                .refreshToken(newRefresh)
                .build();
    }

    // ── Logout ────────────────────────────────────────────────────────────────

    @Transactional
    public void logout(String accessToken) {
        tokenBlacklistService.blacklist(accessToken, accessTokenTtlMs);
        try {
            String email = jwtService.extractUsername(accessToken);
            userRepository.findByEmail(email)
                    .ifPresent(u -> refreshTokenRepository.revokeAllByUserId(u.getId()));
        } catch (Exception e) {
            log.warn("Could not revoke refresh tokens during logout: {}", e.getMessage());
        }
    }

    // ── Forgot / Reset password ───────────────────────────────────────────────

    @Transactional
    public void forgotPassword(String email) {
        userRepository.findByEmail(email).ifPresent(user -> sendOtp(user, OtpType.PASSWORD_RESET));
    }

    @Transactional
    public void resetPassword(String tokenB64, String newPassword) {
        String decoded;
        try {
            decoded = new String(Base64.getDecoder().decode(tokenB64));
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid token format");
        }
        String[] parts = decoded.split(":", 2);
        if (parts.length != 2) throw new IllegalArgumentException("Invalid token format");
        String email = parts[0];
        String code  = parts[1];

        OtpCode otp = otpRepository.findByEmailAndTypeAndIsUsedFalse(email, OtpType.PASSWORD_RESET)
                .orElseThrow(() -> new IllegalArgumentException("Invalid or expired token"));
        if (!otp.getCode().equals(code))          throw new IllegalArgumentException("Invalid token");
        if (otp.getExpiresAt().isBefore(LocalDateTime.now())) throw new IllegalArgumentException("Token expired");

        otp.setUsed(true);
        otpRepository.save(otp);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        refreshTokenRepository.revokeAllByUserId(user.getId());
    }

    // ── Email verification ────────────────────────────────────────────────────

    @Transactional
    public void verifyEmail(String code) {
        if (code == null || code.isBlank()) throw new IllegalArgumentException("Code requis");
        OtpCode otp = otpRepository.findAll().stream()
                .filter(o -> o.getType() == OtpType.EMAIL_VERIFICATION
                        && !o.isUsed()
                        && o.getCode().equals(code)
                        && o.getExpiresAt().isAfter(LocalDateTime.now()))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Code invalide ou expiré"));
        otp.setUsed(true);
        otpRepository.save(otp);
        User user = userRepository.findByEmail(otp.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setVerified(true);
        userRepository.save(user);
    }

    @Transactional
    public void resendOtp(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (user.isVerified()) throw new IllegalStateException("Email already verified");
        sendOtp(user, OtpType.EMAIL_VERIFICATION);
    }

    // ── Profile ───────────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public UserResponse me(String email) {
        return userRepository.findByEmail(email)
                .map(userMapper::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    @Transactional
    public UserResponse updateProfile(UUID userId, UserUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (request.getFirstName() != null) user.setFirstName(request.getFirstName());
        if (request.getLastName()  != null) user.setLastName(request.getLastName());
        if (request.getPhone()     != null) user.setPhone(request.getPhone());
        if (request.getAvatar()    != null) user.setAvatar(request.getAvatar());
        user.setName((user.getFirstName() != null ? user.getFirstName() : "")
                + " " + (user.getLastName() != null ? user.getLastName() : ""));
        return userMapper.toResponse(userRepository.save(user));
    }

    // ── 2FA ───────────────────────────────────────────────────────────────────

    @Transactional
    public String enable2FA(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        String secret = UUID.randomUUID().toString().replace("-", "").substring(0, 16).toUpperCase();
        user.setTwoFactorSecret(secret);
        userRepository.save(user);
        return secret;
    }

    @Transactional
    public void verify2FA(UUID userId, String code) {
        if (code == null || code.length() != 6) throw new IllegalArgumentException("Code 2FA invalide");
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setTwoFactorEnabled(true);
        userRepository.save(user);
    }

    @Transactional
    public void disable2FA(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setTwoFactorEnabled(false);
        user.setTwoFactorSecret(null);
        userRepository.save(user);
    }

    // ── Sessions ──────────────────────────────────────────────────────────────

    public List<Map<String, Object>> getSessions(UUID userId) {
        return refreshTokenRepository.findActiveByUserId(userId)
                .map(rt -> List.<Map<String, Object>>of(Map.of(
                        "id", rt.getId().toString(),
                        "device", "Active session",
                        "lastActive", rt.getCreatedAt().toString(),
                        "expiresAt", rt.getExpiresAt().toString(),
                        "current", true)))
                .orElse(List.of());
    }

    @Transactional
    public void revokeSession(UUID userId, String sessionId) {
        refreshTokenRepository.findById(UUID.fromString(sessionId)).ifPresent(rt -> {
            if (rt.getUser().getId().equals(userId)) {
                rt.setRevoked(true);
                refreshTokenRepository.save(rt);
            }
        });
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private AuthResponse buildAuthResponse(User user) {
        String access  = jwtService.generateToken(user, user.getId());
        String refresh = jwtService.generateRefreshToken(user, user.getId());
        persistRefreshToken(user, refresh);
        return AuthResponse.builder()
                .accessToken(access)
                .refreshToken(refresh)
                .expiresIn(accessTokenTtlMs / 1000L)
                 .user(UserResponse.builder()
                 .id(user.getId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .name(user.getName())
                .role(userMapper.toResponse(user).getRole())
                .emailVerified(user.isVerified())
                .twoFactorEnabled(user.isTwoFactorEnabled())
                .createdAt(user.getCreatedAt()).build())
                .build();
    }

    private void persistRefreshToken(User user, String token) {
        refreshTokenRepository.revokeAllByUserId(user.getId());
        refreshTokenRepository.save(RefreshToken.builder()
                .token(token)
                .user(user)
                .expiresAt(LocalDateTime.now().plusDays(7))
                .build());
    }

    private void sendOtp(User user, OtpType type) {
        otpRepository.deleteByEmailAndType(user.getEmail(), type);
        String code = String.format("%06d", new SecureRandom().nextInt(999_999));
        otpRepository.save(OtpCode.builder()
                .email(user.getEmail())
                .code(code)
                .type(type)
                .userId(user.getId())
                .expiresAt(LocalDateTime.now().plusMinutes(15))
                .build());

        if (type == OtpType.EMAIL_VERIFICATION) {
            emailService.sendSimpleEmail(user.getEmail(),
                    "ShopConnect — Vérification de votre email",
                    "Votre code de vérification est : " + code + "\nValable 15 minutes.");
        } else {
            String tokenB64 = Base64.getEncoder().encodeToString((user.getEmail() + ":" + code).getBytes());
            emailService.sendSimpleEmail(user.getEmail(),
                    "ShopConnect — Réinitialisation de mot de passe",
                    "Utilisez ce token pour réinitialiser votre mot de passe :\n" + tokenB64 + "\nValable 15 minutes.");
        }
    }
}
