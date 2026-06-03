package com.shopconnect.backend.vendor.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
public class ShopSummaryDto {
    private UUID id;
    private String name;
    private String slug;
    private String logo;
    private String status;
    private int productCount;
    private BigDecimal revenue;
}
