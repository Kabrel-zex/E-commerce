package com.shopconnect.backend.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentStatusDTO {
    private UUID transactionId;
    private UUID orderId;
    private String status;
    private BigDecimal amount;
    private String currency;
    private String method;
    private LocalDateTime processedAt;
    private String failureReason;
}
