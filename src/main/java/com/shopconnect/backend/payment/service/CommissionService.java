package com.shopconnect.backend.payment.service;

import com.shopconnect.backend.payment.domain.Commission;
import com.shopconnect.backend.payment.repository.CommissionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class CommissionService {

    private final CommissionRepository commissionRepository;

    @Value("${commission.default-rate:0.05}")
    private BigDecimal defaultCommissionRate;

    public BigDecimal calculateCommission(BigDecimal amount) {
        return amount.multiply(defaultCommissionRate).setScale(2, RoundingMode.HALF_UP);
    }

    @Transactional
    public Commission createCommission(UUID transactionId, UUID vendorId, BigDecimal amount) {
        BigDecimal commissionAmount = calculateCommission(amount);
        Commission commission = Commission.builder()
                .transactionId(transactionId)
                .vendorId(vendorId)
                .amount(commissionAmount)
                .rate(defaultCommissionRate)
                .isPaid(false)
                .build();
        return commissionRepository.save(commission);
    }

    public List<Commission> getUnpaidCommissions(UUID vendorId) {
        return commissionRepository.findByVendorId(vendorId).stream()
                .filter(c -> !c.isPaid())
                .toList();
    }

    @Transactional
    public void processPayout(UUID vendorId) {
        List<Commission> unpaid = getUnpaidCommissions(vendorId);

        unpaid.forEach(c -> {
            c.setPaid(true);
            c.setPaidAt(java.time.LocalDateTime.now());
        });

        commissionRepository.saveAll(unpaid);
        log.info("Processed payout for vendorId={}, commissions={}", vendorId, unpaid.size());
    }
}
