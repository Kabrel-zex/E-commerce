package com.shopconnect.backend.delivery.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ShipmentResponse {
    private String trackingNumber;
    private String labelUrl;
    private String carrier;
    private String status;
    private int estimatedDays;
}
