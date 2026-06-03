package com.shopconnect.backend.payment.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class PayoutResponse {
    private UUID id;
    private UUID vendorId;
    private UUID shopId;
    private BigDecimal amount;
    private String currency;
    private String status;
    private String method;
    private LocalDateTime completedAt;
    private String reference;
    private LocalDateTime createdAt;
}
