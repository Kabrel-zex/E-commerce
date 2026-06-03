package com.shopconnect.backend.cart.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
public class CartItemResponse {
    private UUID id;
    private UUID productId;
    private UUID variantId;
    private String name;
    private String image;
    private BigDecimal price;
    private int quantity;
    private int maxQuantity;
    private UUID vendorId;
    private String vendorName;
    private String sku;
    private String variantLabel;
}
