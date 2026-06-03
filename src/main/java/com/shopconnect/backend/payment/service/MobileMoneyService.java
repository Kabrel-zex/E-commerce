package com.shopconnect.backend.payment.service;

import com.shopconnect.backend.payment.domain.Transaction;
import com.shopconnect.backend.payment.dto.MobileMoneyDTO;
import com.shopconnect.backend.payment.dto.MobileMoneyRequest;
import com.shopconnect.backend.payment.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class MobileMoneyService {

    private final TransactionRepository transactionRepository;
    private final CommissionService commissionService;

    @Transactional
    public MobileMoneyDTO initiatePayment(MobileMoneyRequest request) {
        String reference = "MM-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Transaction tx = Transaction.builder()
                .orderId(request.getOrderId())
                .vendorId(request.getVendorId())
                .amount(request.getAmount())
                .currency(request.getCurrency())
                .method("MOBILE_MONEY")
                .mobileMoneyProvider(request.getProvider())
                .mobileMoneyPhone(request.getPhone())
                .mobileMoneyReference(reference)
                .status("PENDING")
                .build();
        transactionRepository.save(tx);
        log.info("Mobile Money tx created: ref={}, txId={}", reference, tx.getId());

        String ussdCode = "#144#";
        String instruction = String.format("Composez %s sur votre téléphone pour valider le paiement", ussdCode);

        return MobileMoneyDTO.builder()
                .transactionId(tx.getId())
                .reference(reference)
                .instruction(instruction)
                .status("PENDING")
                .build();
    }

    @Transactional
    public void handleWebhook(String reference, String status) {
        Transaction tx = transactionRepository.findByMobileMoneyReference(reference)
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found for reference=" + reference));

        if (!"PENDING".equals(tx.getStatus())) {
            log.info("Transaction {} is already {}, skipping webhook", tx.getId(), tx.getStatus());
            return;
        }

        if ("SUCCESSFUL".equalsIgnoreCase(status)) {
            tx.setStatus("COMPLETED");
            tx.setProcessedAt(LocalDateTime.now());

            BigDecimal commission = commissionService.calculateCommission(tx.getAmount());
            tx.setCommissionAmount(commission);
            tx.setCommissionRate(new BigDecimal("0.05"));
            transactionRepository.save(tx);

            commissionService.createCommission(tx.getId(), tx.getVendorId(), tx.getAmount());
            log.info("Mobile Money payment completed: ref={}", reference);

        } else {
            tx.setStatus("FAILED");
            tx.setFailureReason("Provider status: " + status);
            transactionRepository.save(tx);
            log.warn("Mobile Money payment failed: ref={}, status={}", reference, status);
        }
    }

    @Transactional(readOnly = true)
    public MobileMoneyDTO checkStatus(String reference) {
        Transaction tx = transactionRepository.findByMobileMoneyReference(reference)
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found: " + reference));

        return MobileMoneyDTO.builder()
                .transactionId(tx.getId())
                .reference(reference)
                .status(tx.getStatus())
                .amount(tx.getAmount())
                .build();
    }

    @Transactional
    public void handleWebhook(String payload) {
        log.info("Orange Money webhook received (signature validation stub)");
        String reference = extractReference(payload);
        String status = extractStatus(payload);
        if (reference != null && status != null) {
            handleWebhook(reference, status);
        }
    }

    private String extractReference(String payload) {
        if (payload.contains("\"reference\"")) {
            int start = payload.indexOf("\"reference\":\"") + 13;
            int end = payload.indexOf("\"", start);
            return payload.substring(start, end);
        }
        return null;
    }

    private String extractStatus(String payload) {
        if (payload.contains("\"status\"")) {
            int start = payload.indexOf("\"status\":\"") + 11;
            int end = payload.indexOf("\"", start);
            return payload.substring(start, end);
        }
        return null;
    }

    @Transactional
    public com.shopconnect.backend.payment.dto.RefundDTO processRefund(UUID transactionId, BigDecimal refundAmount) {
        Transaction tx = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found: " + transactionId));

        if (!"COMPLETED".equals(tx.getStatus())) {
            throw new IllegalStateException("Only COMPLETED transactions can be refunded");
        }

        BigDecimal already = tx.getRefundedAmount() != null ? tx.getRefundedAmount() : BigDecimal.ZERO;
        tx.setRefundedAmount(already.add(refundAmount));
        tx.setStatus(tx.getRefundedAmount().compareTo(tx.getAmount()) >= 0
                ? "REFUNDED" : "PARTIALLY_REFUNDED");
        transactionRepository.save(tx);

        return com.shopconnect.backend.payment.dto.RefundDTO.builder()
                .transactionId(tx.getId())
                .amount(refundAmount)
                .status(tx.getStatus())
                .build();
    }

    @Scheduled(fixedDelay = 60_000)
    @Transactional
    public void checkAndExpireTimedOut() {
        LocalDateTime cutoff = LocalDateTime.now().minusMinutes(5);
        List<Transaction> stale = transactionRepository.findPendingMobileMoneyOlderThan(cutoff);

        if (stale.isEmpty()) return;

        log.info("Expiring {} stale Mobile Money transactions", stale.size());
        for (Transaction tx : stale) {
            tx.setStatus("EXPIRED");
            tx.setFailureReason("Timeout: no confirmation received within 5 minutes");
            transactionRepository.save(tx);
        }
    }
}
