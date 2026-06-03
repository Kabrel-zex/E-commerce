package com.shopconnect.backend.vendor.repository;

import com.shopconnect.backend.vendor.domain.AnalyticsSnapshot;
import com.shopconnect.backend.vendor.domain.SnapshotPeriod;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Repository
public interface AnalyticsSnapshotRepository extends JpaRepository<AnalyticsSnapshot, UUID> {

    List<AnalyticsSnapshot> findByVendorIdAndPeriod(UUID vendorId, SnapshotPeriod period);

    List<AnalyticsSnapshot> findByVendorIdAndDateBetween(UUID vendorId, LocalDate from, LocalDate to);

    boolean existsByVendorIdAndDateAndPeriod(UUID vendorId, LocalDate date, SnapshotPeriod period);

    @Query("SELECT COALESCE(SUM(s.revenue), 0) FROM AnalyticsSnapshot s WHERE s.vendorId = :vendorId AND s.date BETWEEN :from AND :to")
    BigDecimal sumRevenueByVendorIdAndDateBetween(@Param("vendorId") UUID vendorId, @Param("from") LocalDate from, @Param("to") LocalDate to);

    @Query("SELECT COALESCE(SUM(s.revenue), 0) FROM AnalyticsSnapshot s WHERE s.vendorId = :vendorId AND s.date BETWEEN :from AND :to")
    BigDecimal sumRevenueByVendorIdAndStatusBetween(@Param("vendorId") UUID vendorId, @Param("from") LocalDate from, @Param("to") LocalDate to);
}
