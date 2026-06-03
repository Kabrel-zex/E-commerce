package com.shopconnect.backend.vendor.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;

@Data
@Builder
public class VendorDashboardDto {
    private BigDecimal totalRevenue;
    private BigDecimal pendingPayout;
    private int totalOrders;
    private int totalProducts;
    private double conversionRate;
    private double revenueChange;
    private double ordersChange;
    private List<RevenueChartPoint> revenueChart;
    private List<OrderStatusBreakdown> orderStatusBreakdown;
    private List<TopProductDto> topProducts;
    private List<VendorOrderDto> recentOrders;
    private List<ShopSummaryDto> shops;
    private List<TrafficSource> trafficSources;

    public static VendorDashboardDto empty() {
        return VendorDashboardDto.builder()
                .totalRevenue(BigDecimal.ZERO)
                .pendingPayout(BigDecimal.ZERO)
                .totalOrders(0)
                .totalProducts(0)
                .conversionRate(0.0)
                .revenueChange(0.0)
                .ordersChange(0.0)
                .revenueChart(Collections.emptyList())
                .orderStatusBreakdown(Collections.emptyList())
                .topProducts(Collections.emptyList())
                .recentOrders(Collections.emptyList())
                .shops(Collections.emptyList())
                .trafficSources(Collections.emptyList())
                .build();
    }

    @Data
    @Builder
    public static class RevenueChartPoint {
        private String date;
        private BigDecimal revenue;
        private int orders;
    }

    @Data
    @Builder
    public static class OrderStatusBreakdown {
        private String status;
        private int count;
    }

    @Data
    @Builder
    public static class TopProductDto {
        private String id;
        private String name;
        private String image;
        private int sales;
        private BigDecimal revenue;
        private int stock;
        private String shopName;
    }

    @Data
    @Builder
    public static class VendorOrderDto {
        private String id;
        private String orderNumber;
        private String customerName;
        private BigDecimal total;
        private String status;
        private int items;
        private String shopName;
        private String createdAt;
    }

    @Data
    @Builder
    public static class TrafficSource {
        private String source;
        private int visits;
        private double percentage;
    }
}
