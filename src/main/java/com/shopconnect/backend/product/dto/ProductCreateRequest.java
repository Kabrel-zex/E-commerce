package com.shopconnect.backend.product.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Data
public class ProductCreateRequest {
    @NotBlank
    private String title;
    private String description;
    @NotNull @Positive
    private BigDecimal price;
    private BigDecimal comparePrice;
    private String currency;
    @NotNull
    private UUID vendorId;
    private UUID shopId;
    @NotNull
    private UUID categoryId;
    private List<String> images;
    private List<String> tags;
    private int totalStock;
}
