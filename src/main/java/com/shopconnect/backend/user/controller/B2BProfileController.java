package com.shopconnect.backend.user.controller;

import com.shopconnect.backend.auth.dto.AuthResponse;
import com.shopconnect.backend.auth.dto.RegisterRequest;
import com.shopconnect.backend.auth.service.AuthService;
import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.user.domain.B2BProfile;
import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.user.dto.B2BProfileRequest;
import com.shopconnect.backend.user.service.B2BProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/b2b")
@RequiredArgsConstructor
public class B2BProfileController {

    private final B2BProfileService b2bProfileService;
    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> registerWithProfile(
            @Valid @RequestBody Map<String, Object> body) {
        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setFirstName((String) body.get("firstName"));
        registerRequest.setLastName((String) body.get("lastName"));
        registerRequest.setEmail((String) body.get("email"));
        registerRequest.setPassword((String) body.get("password"));
        registerRequest.setPhone((String) body.get("phone"));
        registerRequest.setRole("B2B_BUYER");

        AuthResponse authResponse = authService.register(registerRequest);

        B2BProfileRequest profileRequest = new B2BProfileRequest();
        profileRequest.setCompanyName((String) body.get("companyName"));
        profileRequest.setSiret((String) body.get("siret"));
        profileRequest.setIban((String) body.get("iban"));
        profileRequest.setAddress((String) body.get("address"));
        profileRequest.setCity((String) body.get("city"));
        profileRequest.setPostalCode((String) body.get("postalCode"));
        profileRequest.setCountry((String) body.get("country"));

        b2bProfileService.createProfile(authResponse.getUser().getId(), profileRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(authResponse));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<B2BProfile>> getMyProfile(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(ApiResponse.ok(b2bProfileService.getByUserId(user.getId())));
    }

    @PatchMapping("/me")
    public ResponseEntity<ApiResponse<B2BProfile>> updateMyProfile(
            @Valid @RequestBody B2BProfileRequest request,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(ApiResponse.ok(b2bProfileService.updateProfile(user.getId(), request)));
    }
}
