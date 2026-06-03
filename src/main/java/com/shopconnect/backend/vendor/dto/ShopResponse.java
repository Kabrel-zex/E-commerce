package com.shopconnect.backend.vendor.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class ShopResponse {
    private UUID id;
    private UUID vendorId;
    private String name;
    private String slug;
    private String logo;
    private String banner;
    private String description;
    private String status;
    private String domain;
    private String themePrimaryColor;
    private String themeAccentColor;
    private String themeLayout;
    private String email;
    private String phone;
    private int productCount;
    private int orderCount;
    private BigDecimal revenue;
    private BigDecimal rating;
    private int reviewCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
