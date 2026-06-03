package com.shopconnect.backend.vendor.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class ShopCreateRequest {
    @NotNull
    private UUID vendorId;
    @NotBlank
    private String name;
    private String description;
    private String logo;
    private String banner;
    private String domain;
    private String email;
    private String phone;
}
