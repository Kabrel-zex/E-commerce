package com.shopconnect.backend.payment.service;

import com.shopconnect.backend.payment.domain.Transaction;
import com.shopconnect.backend.payment.dto.RefundDTO;
import com.shopconnect.backend.payment.dto.RefundRequest;
import com.shopconnect.backend.payment.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class RefundService {

    private final TransactionRepository transactionRepository;
    private final StripePaymentService stripePaymentService;
    private final MobileMoneyService mobileMoneyService;

    @Transactional
    public RefundDTO initiateRefund(UUID transactionId, RefundRequest request) {
        Transaction tx = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found: " + transactionId));

        BigDecimal amount = request.getAmount();
        return "STRIPE".equals(tx.getMethod())
                ? stripePaymentService.processRefund(transactionId, amount)
                : mobileMoneyService.processRefund(transactionId, amount);
    }

    public RefundDTO getRefundStatus(UUID orderId) {
        return transactionRepository.findByOrderId(orderId).stream()
                .findFirst()
                .map(tx -> RefundDTO.builder()
                        .transactionId(tx.getId())
                        .amount(tx.getRefundedAmount())
                        .status(tx.getStatus())
                        .reason(tx.getRefundReason())
                        .build())
                .orElseThrow(() -> new IllegalArgumentException("No refund found for orderId=" + orderId));
    }
}
