package com.shopconnect.backend.product.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
public class ProductVariantDto {
    private UUID id;
    private String name;
    private String sku;
    private BigDecimal price;
    private int stock;
}
