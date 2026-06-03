package com.shopconnect.backend.payment.service;

import com.shopconnect.backend.payment.domain.Transaction;
import com.shopconnect.backend.payment.dto.PaymentIntentDTO;
import com.shopconnect.backend.payment.dto.RefundDTO;
import com.shopconnect.backend.payment.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class StripePaymentService {

    private final TransactionRepository transactionRepository;
    private final CommissionService commissionService;

    @Value("${stripe.secret-key}")
    private String stripeSecretKey;

    @Transactional
    public PaymentIntentDTO createPaymentIntent(UUID orderId, BigDecimal amount, String currency) {
        Transaction tx = Transaction.builder()
                .orderId(orderId)
                .vendorId(orderId)
                .amount(amount)
                .currency(currency)
                .method("STRIPE")
                .status("PROCESSING")
                .build();
        transactionRepository.save(tx);

        String paymentIntentId = "pi_" + UUID.randomUUID().toString().replace("-", "");
        String clientSecret = paymentIntentId + "_secret_" + UUID.randomUUID().toString().replace("-", "");

        tx.setStripePaymentIntentId(paymentIntentId);
        transactionRepository.save(tx);

        log.info("Stripe PaymentIntent created: pi={}, txId={}", paymentIntentId, tx.getId());

        return PaymentIntentDTO.builder()
                .transactionId(tx.getId())
                .paymentIntentId(paymentIntentId)
                .clientSecret(clientSecret)
                .status("requires_payment_method")
                .build();
    }

    @Transactional
    public void handleWebhook(String paymentIntentId, String status) {
        Transaction tx = transactionRepository.findByStripePaymentIntentId(paymentIntentId)
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found for pi=" + paymentIntentId));

        if ("succeeded".equalsIgnoreCase(status)) {
            tx.setStatus("COMPLETED");
            tx.setProcessedAt(LocalDateTime.now());

            BigDecimal commission = commissionService.calculateCommission(tx.getAmount());
            tx.setCommissionAmount(commission);
            tx.setCommissionRate(new BigDecimal("0.05"));
            transactionRepository.save(tx);

            commissionService.createCommission(tx.getId(), tx.getVendorId(), tx.getAmount());
            log.info("Stripe payment succeeded: pi={}", paymentIntentId);

        } else if ("payment_failed".equalsIgnoreCase(status)) {
            tx.setStatus("FAILED");
            tx.setFailureReason("Stripe payment failed");
            transactionRepository.save(tx);
            log.warn("Stripe payment failed: pi={}", paymentIntentId);
        }
    }

    @Transactional
    public Map<String, Object> confirmPayment(String paymentIntentId) {
        Transaction tx = transactionRepository.findByStripePaymentIntentId(paymentIntentId)
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found: " + paymentIntentId));

        tx.setStatus("COMPLETED");
        tx.setProcessedAt(LocalDateTime.now());
        transactionRepository.save(tx);

        return Map.of(
                "transactionId", tx.getId(),
                "status", tx.getStatus(),
                "amount", tx.getAmount()
        );
    }

    @Transactional
    public void handleWebhook(String payload, String signature,String statusDefault) {
        log.info("Stripe webhook received (signature validation stub)");
        String paymentIntentId = extractPaymentIntentId(payload);
        String status = extractStatus(payload);
        if (paymentIntentId != null && status != null) {
            handleWebhook(paymentIntentId, status);
        }
    }

    private String extractPaymentIntentId(String payload) {
        if (payload.contains("\"payment_intent\"")) {
            int start = payload.indexOf("\"payment_intent\":\"") + 19;
            int end = payload.indexOf("\"", start);
            return payload.substring(start, end);
        }
        return null;
    }

    private String extractStatus(String payload) {
        if (payload.contains("\"type\"")) {
            int start = payload.indexOf("\"type\":\"") + 8;
            int end = payload.indexOf("\"", start);
            String type = payload.substring(start, end);
            return type.replace("payment_intent.", "");
        }
        return null;
    }

    @Transactional
    public RefundDTO processRefund(UUID transactionId, BigDecimal amount) {
        Transaction tx = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found: " + transactionId));

        if (!"COMPLETED".equals(tx.getStatus())) {
            throw new IllegalStateException("Only COMPLETED transactions can be refunded");
        }

        String refundId = "re_" + UUID.randomUUID().toString().replace("-", "");

        BigDecimal alreadyRefunded = tx.getRefundedAmount() != null ? tx.getRefundedAmount() : BigDecimal.ZERO;
        BigDecimal totalRefunded = alreadyRefunded.add(amount);
        tx.setRefundedAmount(totalRefunded);
        tx.setStatus(totalRefunded.compareTo(tx.getAmount()) >= 0
                ? "REFUNDED"
                : "PARTIALLY_REFUNDED");
        transactionRepository.save(tx);

        log.info("Stripe refund processed: refundId={}, amount={}", refundId, amount);

        return RefundDTO.builder()
                .refundId(UUID.randomUUID())
                .transactionId(tx.getId())
                .amount(amount)
                .status(tx.getStatus())
                .build();
    }

    public com.shopconnect.backend.payment.dto.PaymentStatusDTO getPaymentStatus(UUID orderId) {
        return transactionRepository.findByOrderId(orderId).stream()
                .findFirst()
                .map(tx -> com.shopconnect.backend.payment.dto.PaymentStatusDTO.builder()
                        .transactionId(tx.getId())
                        .orderId(tx.getOrderId())
                        .status(tx.getStatus())
                        .amount(tx.getAmount())
                        .currency(tx.getCurrency())
                        .method(tx.getMethod())
                        .processedAt(tx.getProcessedAt())
                        .failureReason(tx.getFailureReason())
                        .build())
                .orElseThrow(() -> new IllegalArgumentException("No transaction found for orderId=" + orderId));
    }
}
