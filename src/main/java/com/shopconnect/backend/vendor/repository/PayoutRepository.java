package com.shopconnect.backend.vendor.repository;

import com.shopconnect.backend.vendor.domain.Payout;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository("vendorPayoutRepository")
public interface PayoutRepository extends JpaRepository<Payout, UUID> {
    List<Payout> findByVendorIdOrderByCreatedAtDesc(UUID vendorId);
    List<Payout> findByStatus(com.shopconnect.backend.vendor.domain.PayoutStatus status);
}
