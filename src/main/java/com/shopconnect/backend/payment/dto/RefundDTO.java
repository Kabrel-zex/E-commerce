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
public class RefundDTO {
    private UUID refundId;
    private UUID transactionId;
    private BigDecimal amount;
    private String status;
    private String reason;
}
