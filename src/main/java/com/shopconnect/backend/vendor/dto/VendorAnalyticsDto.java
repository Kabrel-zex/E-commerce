package com.shopconnect.backend.vendor.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;

@Data
@Builder
public class VendorAnalyticsDto {
    private String period;
    private BigDecimal revenue;
    private int orders;
    private int visitors;
    private double conversionRate;
    private BigDecimal averageOrderValue;
    private List<TopCategory> topCategories;
    private List<ShopPerformance> shopPerformance;

    public static VendorAnalyticsDto empty(String period) {
        return VendorAnalyticsDto.builder()
                .period(period)
                .revenue(BigDecimal.ZERO)
                .orders(0)
                .visitors(0)
                .conversionRate(0.0)
                .averageOrderValue(BigDecimal.ZERO)
                .topCategories(Collections.emptyList())
                .shopPerformance(Collections.emptyList())
                .build();
    }

    @Data
    @Builder
    public static class TopCategory {
        private String name;
        private BigDecimal revenue;
    }

    @Data
    @Builder
    public static class ShopPerformance {
        private String shopId;
        private String shopName;
        private BigDecimal revenue;
        private int orders;
        private double conversionRate;
    }
}
