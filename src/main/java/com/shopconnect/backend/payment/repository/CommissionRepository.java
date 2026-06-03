package com.shopconnect.backend.payment.repository;

import com.shopconnect.backend.payment.domain.Commission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CommissionRepository extends JpaRepository<Commission, UUID> {
    List<Commission> findByVendorId(UUID vendorId);
}
