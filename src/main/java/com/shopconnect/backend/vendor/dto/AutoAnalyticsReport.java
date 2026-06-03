package com.shopconnect.backend.vendor.dto;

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
public class AutoAnalyticsReport {
    private UUID vendorId;
    private LocalDate periodStart;
    private LocalDate periodEnd;
    private BigDecimal totalRevenue;
    private Integer totalOrders;
    private BigDecimal totalCommission;
    private BigDecimal netRevenue;
    private BigDecimal conversionRate;
}
