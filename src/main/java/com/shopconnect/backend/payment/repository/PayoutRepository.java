package com.shopconnect.backend.payment.repository;

import com.shopconnect.backend.payment.domain.Payout;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository("paymentPayoutRepository")
public interface PayoutRepository extends JpaRepository<Payout, UUID> {
    Page<Payout> findByVendorId(UUID vendorId, Pageable pageable);
    Page<Payout> findByShopId(UUID shopId, Pageable pageable);
}
