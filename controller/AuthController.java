package com.shopconnect.backend.auth.controller;

import com.shopconnect.backend.auth.dto.*;
import com.shopconnect.backend.auth.service.AuthService;
import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.user.dto.AddressDto;
import com.shopconnect.backend.user.dto.UserResponse;
import com.shopconnect.backend.user.dto.UserUpdateRequest;
import com.shopconnect.backend.user.service.AddressService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final AddressService addressService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(authService.register(request)));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(authService.login(request)));
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<RefreshTokenResponse>> refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(authService.refresh(request)));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserResponse>> me(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok(authService.me(authentication.getName())));
    }

    @PutMapping("/me")
    public ResponseEntity<ApiResponse<UserResponse>> updateProfile(
            Authentication authentication,
            @Valid @RequestBody UserUpdateRequest request) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(ApiResponse.ok(authService.updateProfile(user.getId(), request)));
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout(
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            authService.logout(authHeader.substring(7));
        }
        return ResponseEntity.ok(ApiResponse.ok("Logged out", null));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<Void>> forgotPassword(@RequestBody Map<String, String> body) {
        authService.forgotPassword(body.get("email"));
        return ResponseEntity.ok(ApiResponse.ok("Reset email sent", null));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<Void>> resetPassword(@RequestBody Map<String, String> body) {
        authService.resetPassword(body.get("token"), body.get("newPassword"));
        return ResponseEntity.ok(ApiResponse.ok("Password reset successful", null));
    }

    @PostMapping("/verify-email")
    public ResponseEntity<ApiResponse<Void>> verifyEmail(@RequestBody Map<String, String> body) {
        authService.verifyEmail(body.get("token"));
        return ResponseEntity.ok(ApiResponse.ok("Email verified", null));
    }

    @PostMapping("/resend-otp")
    public ResponseEntity<ApiResponse<Void>> resendOtp(@RequestBody Map<String, String> body) {
        authService.resendOtp(body.get("email"));
        return ResponseEntity.ok(ApiResponse.ok("OTP sent", null));
    }

    @PostMapping("/2fa/enable")
    public ResponseEntity<ApiResponse<Map<String, String>>> enable2FA(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        String secret = authService.enable2FA(user.getId());
        return ResponseEntity.ok(ApiResponse.ok(Map.of("secret", secret)));
    }

    @PostMapping("/2fa/verify")
    public ResponseEntity<ApiResponse<Void>> verify2FA(
            Authentication authentication,
            @RequestBody Map<String, String> body) {
        User user = (User) authentication.getPrincipal();
        authService.verify2FA(user.getId(), body.get("code"));
        return ResponseEntity.ok(ApiResponse.ok("2FA verified", null));
    }

    @PostMapping("/2fa/disable")
    public ResponseEntity<ApiResponse<Void>> disable2FA(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        authService.disable2FA(user.getId());
        return ResponseEntity.ok(ApiResponse.ok("2FA disabled", null));
    }

    @GetMapping("/addresses")
    public ResponseEntity<ApiResponse<List<AddressDto>>> getAddresses(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(ApiResponse.ok(addressService.findByUserId(user.getId())));
    }

    @PostMapping("/addresses")
    public ResponseEntity<ApiResponse<AddressDto>> createAddress(
            Authentication authentication,
            @RequestBody AddressDto dto) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(ApiResponse.ok(addressService.create(user.getId(), dto)));
    }

    @PatchMapping("/addresses/{id}")
    public ResponseEntity<ApiResponse<AddressDto>> updateAddress(
            Authentication authentication,
            @PathVariable UUID id,
            @RequestBody AddressDto dto) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(ApiResponse.ok(addressService.update(user.getId(), id, dto)));
    }

    @DeleteMapping("/addresses/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAddress(
            Authentication authentication,
            @PathVariable UUID id) {
        User user = (User) authentication.getPrincipal();
        addressService.delete(user.getId(), id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted", null));
    }

    @GetMapping("/sessions")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getSessions(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(ApiResponse.ok(authService.getSessions(user.getId())));
    }

    @DeleteMapping("/sessions/{sessionId}")
    public ResponseEntity<ApiResponse<Void>> revokeSession(
            Authentication authentication,
            @PathVariable String sessionId) {
        User user = (User) authentication.getPrincipal();
        authService.revokeSession(user.getId(), sessionId);
        return ResponseEntity.ok(ApiResponse.ok("Session revoked", null));
    }
}
