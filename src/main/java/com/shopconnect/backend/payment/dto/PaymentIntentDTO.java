package com.shopconnect.backend.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentIntentDTO {
    private UUID transactionId;
    private String paymentIntentId;
    private String clientSecret;
    private String status;
}
