package com.shopconnect.backend.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank
    private String firstName;
    private String lastName;
    @NotBlank @Email
    private String email;
    @NotBlank
    private String password;
    private String phone;
    private String role;
}
