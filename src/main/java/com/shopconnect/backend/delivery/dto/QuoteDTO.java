package com.shopconnect.backend.delivery.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class QuoteDTO {
    private String carrier;
    private String service;
    private BigDecimal price;
    private int estimatedDays;
    private boolean freeShipping;
    private String zone;
}
