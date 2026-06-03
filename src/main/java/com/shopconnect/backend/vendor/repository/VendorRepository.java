package com.shopconnect.backend.vendor.repository;

import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.domain.VendorStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface VendorRepository extends JpaRepository<Vendor, UUID> {
    Optional<Vendor> findByUserId(UUID userId);
    Optional<Vendor> findBySlug(String slug);
    boolean existsBySlug(String slug);
    Page<Vendor> findByStatus(VendorStatus status, Pageable pageable);
}
