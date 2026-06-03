package com.shopconnect.backend.order.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class OrderItemRequest {
    @NotNull
    private UUID productId;
    @Positive
    private int quantity;
    @NotNull
    private BigDecimal unitPrice;
    private String variantName;
}
