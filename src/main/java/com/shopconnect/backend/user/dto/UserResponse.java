package com.shopconnect.backend.user.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class UserResponse {
    private UUID id;
    private String email;
    private String firstName;
    private String lastName;
    private String name;
    private String phone;
    private String avatar;
    private String role;
    private boolean emailVerified;
    private boolean twoFactorEnabled;
    private boolean isActive;
    private LocalDateTime createdAt;
}
