package com.shopconnect.backend.vendor.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class VendorResponse {
    private UUID id;
    private UUID userId;
    private String name;
    private String slug;
    private String description;
    private String logo;
    private String banner;
    private String email;
    private String phone;
    private String status;
    private String kycStatus;
    private boolean stripeConnected;
    private String payoutMethod;
    private BigDecimal commissionRate;
    private int productCount;
    private int shopCount;
    private boolean active;
    private boolean approved;
    private BigDecimal rating;
    private int reviewCount;
    private List<ShopSummaryDto> shops;
    private LocalDateTime createdAt;
}
