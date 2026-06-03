package com.shopconnect.backend.delivery.dto;

import com.shopconnect.backend.delivery.domain.CarrierType;
import com.shopconnect.backend.delivery.domain.ShipmentStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class ShipmentDTO {
    private UUID id;
    private UUID orderId;
    private CarrierType carrier;
    private String trackingNumber;
    private String labelUrl;
    private ShipmentStatus status;
    private String fromCity;
    private String toCity;
    private BigDecimal weight;
    private BigDecimal shippingCost;
    private LocalDate estimatedDelivery;
    private LocalDateTime createdAt;
}
