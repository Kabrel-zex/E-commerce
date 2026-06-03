package com.shopconnect.backend.payment.service;

import com.shopconnect.backend.payment.domain.Payout;
import com.shopconnect.backend.payment.domain.PaymentTransaction;
import com.shopconnect.backend.payment.dto.PayoutResponse;
import com.shopconnect.backend.payment.mapper.PayoutMapper;
import com.shopconnect.backend.payment.repository.PayoutRepository;
import com.shopconnect.backend.payment.repository.PaymentTransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PayoutRepository payoutRepository;
    private final PaymentTransactionRepository transactionRepository;
    private final PayoutMapper payoutMapper;

    @Transactional(readOnly = true)
    public Page<PayoutResponse> findAllPayouts(Pageable pageable) {
        return payoutRepository.findAll(pageable).map(payoutMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<PayoutResponse> findPayoutsByVendorId(UUID vendorId, Pageable pageable) {
        return payoutRepository.findByVendorId(vendorId, pageable).map(payoutMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<PayoutResponse> findPayoutsByShopId(UUID shopId, Pageable pageable) {
        return payoutRepository.findByShopId(shopId, pageable).map(payoutMapper::toResponse);
    }

    @Transactional
    public PayoutResponse savePayout(Payout payout) {
        return payoutMapper.toResponse(payoutRepository.save(payout));
    }

    @Transactional(readOnly = true)
    public Page<PaymentTransaction> findAllTransactions(Pageable pageable) {
        return transactionRepository.findAll(pageable);
    }

    @Transactional
    public PaymentTransaction saveTransaction(PaymentTransaction transaction) {
        return transactionRepository.save(transaction);
    }
}
