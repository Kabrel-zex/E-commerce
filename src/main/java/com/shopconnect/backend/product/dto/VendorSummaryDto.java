package com.shopconnect.backend.product.dto;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class VendorSummaryDto {
    private UUID id;
    private String name;
    private String slug;
    private String logo;
    private double rating;
}
