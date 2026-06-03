package com.shopconnect.backend.cart.domain;

import lombok.*;

import java.math.BigDecimal;

@Data @Builder @AllArgsConstructor @NoArgsConstructor
public class CartSummary {
    private int itemCount;
    private BigDecimal subtotal;
    private String currency;
}
