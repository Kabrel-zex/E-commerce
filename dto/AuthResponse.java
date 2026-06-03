package com.shopconnect.backend.auth.dto;

import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Data;

import java.util.UUID;

import com.shopconnect.backend.user.dto.UserResponse;

@Data
@Builder
public class AuthResponse {
    private UserResponse user;
    private String accessToken;
    private String refreshToken;
    private long expiresIn;
}
