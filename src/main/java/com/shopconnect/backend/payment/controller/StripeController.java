package com.shopconnect.backend.payment.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.payment.dto.PaymentIntentDTO;
import com.shopconnect.backend.payment.service.StripePaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/payments/stripe")
@RequiredArgsConstructor
public class StripeController {

    private final StripePaymentService stripePaymentService;

    @PostMapping("/create-intent")
    public ResponseEntity<ApiResponse<PaymentIntentDTO>> createPaymentIntent(
            @RequestParam UUID orderId,
            @RequestParam BigDecimal amount,
            @RequestParam(defaultValue = "XOF") String currency) {
        return ResponseEntity.ok(ApiResponse.ok(
                stripePaymentService.createPaymentIntent(orderId, amount, currency)));
    }

    @PostMapping("/confirm")
    public ResponseEntity<ApiResponse<Map<String, Object>>> confirmPayment(
            @RequestParam String paymentIntentId) {
        return ResponseEntity.ok(ApiResponse.ok(
                stripePaymentService.confirmPayment(paymentIntentId)));
    }

    @PostMapping("/webhook")
    public ResponseEntity<String> handleStripeWebhook(@RequestBody String payload,
            @RequestHeader("Stripe-Signature") String signature) {
        stripePaymentService.handleWebhook(payload, signature);
        return ResponseEntity.ok("Webhook processed");
    }
}
