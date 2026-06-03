package com.shopconnect.backend.delivery.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class QuoteRequestDTO {
    private String fromCountry;
    private String toCountry;
    private BigDecimal weightKg;
    private Double orderAmount;
}
