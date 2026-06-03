package com.shopconnect.backend.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MobileMoneyRequest {
    private UUID orderId;
    private UUID vendorId;
    private BigDecimal amount;
    private String currency;
    private String provider;
    private String phone;
}
