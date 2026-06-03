package com.shopconnect.backend.vendor.dto;

import com.shopconnect.backend.vendor.domain.SnapshotPeriod;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticDTO {
    private UUID snapshotId;
    private UUID vendorId;
    private LocalDate date;
    private SnapshotPeriod period;
    private BigDecimal revenue;
    private Integer orderCount;
    private BigDecimal commissionAmount;
    private BigDecimal conversionRate;
    private Integer totalProductViews;
    private Integer newCustomers;
}
