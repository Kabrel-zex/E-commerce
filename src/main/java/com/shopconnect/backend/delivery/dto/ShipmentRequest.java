package com.shopconnect.backend.delivery.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class ShipmentRequest {
    private UUID orderId;
    private String carrier;
    private String from;
    private String to;
    private String reference;
    private BigDecimal weight;
    private BigDecimal shippingCost;
}
