package com.shopconnect.backend.auth.controller;

import com.shopconnect.backend.auth.dto.AuthResponse;
import com.shopconnect.backend.auth.service.OAuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/oauth")
@RequiredArgsConstructor
public class OAuthController {

    private final OAuthService oauthService;

    @PostMapping("/google/callback")
    public ResponseEntity<AuthResponse> googleCallback(@RequestParam String code) {
        return ResponseEntity.ok(oauthService.processGoogleOAuth(code));
    }

    @PostMapping("/facebook/callback")
    public ResponseEntity<AuthResponse> facebookCallback(@RequestParam String code) {
        return ResponseEntity.ok(oauthService.processFacebookOAuth(code));
    }

    @PostMapping("/github/callback")
    public ResponseEntity<AuthResponse> githubCallback(@RequestParam String code) {
        return ResponseEntity.ok(oauthService.processGithubOAuth(code));
    }
}
