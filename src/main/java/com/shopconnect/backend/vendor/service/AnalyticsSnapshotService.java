package com.shopconnect.backend.vendor.service;

import com.shopconnect.backend.vendor.domain.AnalyticsSnapshot;
import com.shopconnect.backend.vendor.domain.SnapshotPeriod;
import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.dto.AnalyticDTO;
import com.shopconnect.backend.vendor.dto.AutoAnalyticsReport;
import com.shopconnect.backend.vendor.repository.AnalyticsSnapshotRepository;
import com.shopconnect.backend.vendor.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class AnalyticsSnapshotService {

    private final AnalyticsSnapshotRepository snapshotRepository;
    private final VendorRepository vendorRepository;

    @Transactional
    public void recordSale(UUID vendorId, BigDecimal amount, UUID orderId) {
        LocalDate today = LocalDate.now();

        List<AnalyticsSnapshot> existing =
                snapshotRepository.findByVendorIdAndPeriod(vendorId, SnapshotPeriod.DAILY)
                        .stream().filter(s -> s.getDate().equals(today)).toList();

        AnalyticsSnapshot snapshot;
        if (!existing.isEmpty()) {
            snapshot = existing.get(0);
            snapshot.setRevenue(snapshot.getRevenue().add(amount));
            snapshot.setOrderCount(snapshot.getOrderCount() + 1);
        } else {
            BigDecimal commission = amount.multiply(getCommissionRate(vendorId))
                    .setScale(2, RoundingMode.HALF_UP);
            snapshot = AnalyticsSnapshot.builder()
                    .vendorId(vendorId)
                    .date(today)
                    .period(SnapshotPeriod.DAILY)
                    .revenue(amount)
                    .orderCount(1)
                    .commissionAmount(commission)
                    .conversionRate(BigDecimal.ZERO)
                    .build();
        }
        snapshotRepository.save(snapshot);
        log.debug("Recorded sale for vendorId={} amount={}", vendorId, amount);
    }

    public AnalyticDTO getDataSnapshot(UUID vendorId, LocalDate date) {
        return snapshotRepository
                .findByVendorIdAndDateBetween(vendorId, date, date)
                .stream().findFirst()
                .map(this::toDTO)
                .orElse(AnalyticDTO.builder().vendorId(vendorId).date(date).build());
    }

    public List<AnalyticDTO> getDataSnapshotRange(UUID vendorId, LocalDate from, LocalDate to) {
        return snapshotRepository.findByVendorIdAndDateBetween(vendorId, from, to)
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    public AutoAnalyticsReport computeForVendor(UUID vendorId, LocalDate from, LocalDate to) {
        List<AnalyticsSnapshot> snapshots =
                snapshotRepository.findByVendorIdAndDateBetween(vendorId, from, to);

        BigDecimal totalRevenue = snapshots.stream()
                .map(AnalyticsSnapshot::getRevenue)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        int totalOrders = snapshots.stream().mapToInt(AnalyticsSnapshot::getOrderCount).sum();

        BigDecimal totalCommission = snapshots.stream()
                .map(AnalyticsSnapshot::getCommissionAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal conversionRate = snapshots.stream()
                .map(AnalyticsSnapshot::getConversionRate)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        if (!snapshots.isEmpty()) {
            conversionRate = conversionRate.divide(
                    BigDecimal.valueOf(snapshots.size()), 4, RoundingMode.HALF_UP);
        }

        return AutoAnalyticsReport.builder()
                .vendorId(vendorId)
                .periodStart(from)
                .periodEnd(to)
                .totalRevenue(totalRevenue)
                .totalOrders(totalOrders)
                .totalCommission(totalCommission)
                .netRevenue(totalRevenue.subtract(totalCommission))
                .conversionRate(conversionRate)
                .build();
    }

    @Scheduled(cron = "0 0 0 * * *")
    @Transactional
    public void computeHighSnapshot() {
        LocalDate yesterday = LocalDate.now().minusDays(1);
        log.info("Computing analytics snapshots for {}", yesterday);

        vendorRepository.findAll().stream()
                .filter(v -> "ACTIVE".equals(v.getStatus()))
                .forEach(vendor -> buildSnapshot(vendor.getId(), yesterday, SnapshotPeriod.DAILY));
    }

    private void buildSnapshot(UUID vendorId, LocalDate date, SnapshotPeriod period) {
        if (snapshotRepository.existsByVendorIdAndDateAndPeriod(vendorId, date, period)) return;

        BigDecimal revenue = snapshotRepository.sumRevenueByVendorIdAndDateBetween(
                vendorId, date, date);
        if (revenue == null) revenue = BigDecimal.ZERO;

        BigDecimal commission = revenue.multiply(getCommissionRate(vendorId))
                .setScale(2, RoundingMode.HALF_UP);

        snapshotRepository.save(AnalyticsSnapshot.builder()
                .vendorId(vendorId)
                .date(date)
                .period(period)
                .revenue(revenue)
                .orderCount(0)
                .commissionAmount(commission)
                .conversionRate(BigDecimal.ZERO)
                .build());
    }

    private BigDecimal getCommissionRate(UUID vendorId) {
        return vendorRepository.findById(vendorId)
                .map(Vendor::getCommissionRate)
                .orElse(new BigDecimal("0.05"));
    }

    private AnalyticDTO toDTO(AnalyticsSnapshot s) {
        return AnalyticDTO.builder()
                .snapshotId(s.getId())
                .vendorId(s.getVendorId())
                .date(s.getDate())
                .period(s.getPeriod())
                .revenue(s.getRevenue())
                .orderCount(s.getOrderCount())
                .commissionAmount(s.getCommissionAmount())
                .conversionRate(s.getConversionRate())
                .totalProductViews(s.getTotalProductViews())
                .newCustomers(s.getNewCustomers())
                .build();
    }
}
