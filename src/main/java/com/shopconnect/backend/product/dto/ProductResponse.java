package com.shopconnect.backend.product.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class ProductResponse {
    private UUID id;
    private String name;
    private String slug;
    private String description;
    private String shortDescription;
    private UUID shopId;
    private BigDecimal price;
    private BigDecimal compareAtPrice;
    private String currency;
    private String status;
    private int stock;
    private String sku;
    private boolean published;
    private double rating;
    private int reviewCount;
    private List<ProductImageDto> images;
    private List<String> tags;
    private CategoryDto category;
    private VendorSummaryDto vendor;
    private List<ProductVariantDto> variants;
    private List<ProductAttributeDto> attributes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
