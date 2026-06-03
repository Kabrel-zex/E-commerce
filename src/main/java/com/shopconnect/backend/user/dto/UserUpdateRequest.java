package com.shopconnect.backend.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class UserUpdateRequest {
    @NotBlank
    private String firstName;
    private String lastName;
    @NotBlank @Email
    private String email;
    private String phone;
    private String avatar;
}
