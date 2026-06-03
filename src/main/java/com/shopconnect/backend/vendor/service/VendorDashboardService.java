package com.shopconnect.backend.vendor.service;

import com.shopconnect.backend.order.domain.Order;
import com.shopconnect.backend.order.domain.OrderStatus;
import com.shopconnect.backend.order.repository.OrderRepository;
import com.shopconnect.backend.product.repository.ProductRepository;
import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.user.repository.UserRepository;
import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.dto.*;
import com.shopconnect.backend.vendor.mapper.ShopMapper;
import com.shopconnect.backend.vendor.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VendorDashboardService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final VendorRepository vendorRepository;
    private final UserRepository userRepository;
    private final ShopMapper shopMapper;

    @Transactional(readOnly = true)
    public VendorDashboardDto buildDashboard(UUID vendorId) {
        Vendor vendor = vendorRepository.findById(vendorId).orElse(null);
        if (vendor == null) return VendorDashboardDto.empty();

        List<Order> allOrders = orderRepository.findByVendorId(vendorId, org.springframework.data.domain.Pageable.unpaged()).getContent();
        List<Order> recentOrders = orderRepository.findTop5ByVendorIdOrderByCreatedAtDesc(vendorId);

        BigDecimal totalRevenue = allOrders.stream()
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long totalOrders = allOrders.size();
        long totalProducts = productRepository.countByVendorId(vendorId);

        // Pending payout = sum of paid orders not yet shipped
        BigDecimal pendingPayout = allOrders.stream()
                .filter(o -> o.isPaid() && o.getStatus() != OrderStatus.DELIVERED && o.getStatus() != OrderStatus.CANCELLED && o.getStatus() != OrderStatus.REFUNDED)
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Calculate changes vs previous 30 days
        LocalDateTime thirtyDaysAgo = LocalDateTime.now().minusDays(30);
        LocalDateTime sixtyDaysAgo = LocalDateTime.now().minusDays(60);

        List<Order> currentPeriod = allOrders.stream().filter(o -> o.getCreatedAt() != null && o.getCreatedAt().isAfter(thirtyDaysAgo)).toList();
        List<Order> previousPeriod = allOrders.stream().filter(o -> o.getCreatedAt() != null && o.getCreatedAt().isAfter(sixtyDaysAgo) && o.getCreatedAt().isBefore(thirtyDaysAgo)).toList();

        BigDecimal currentRevenue = currentPeriod.stream().map(Order::getTotalAmount).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal previousRevenue = previousPeriod.stream().map(Order::getTotalAmount).reduce(BigDecimal.ZERO, BigDecimal::add);
        double revenueChange = previousRevenue.compareTo(BigDecimal.ZERO) > 0
                ? currentRevenue.subtract(previousRevenue).multiply(BigDecimal.valueOf(100)).divide(previousRevenue, 2, RoundingMode.HALF_UP).doubleValue()
                : 0.0;

        double ordersChange = previousPeriod.size() > 0
                ? ((double) (currentPeriod.size() - previousPeriod.size()) / previousPeriod.size()) * 100
                : 0.0;

        // Order status breakdown
        Map<OrderStatus, Long> statusCounts = allOrders.stream().collect(Collectors.groupingBy(Order::getStatus, Collectors.counting()));
        List<VendorDashboardDto.OrderStatusBreakdown> orderStatusBreakdown = Arrays.stream(OrderStatus.values())
                .map(s -> VendorDashboardDto.OrderStatusBreakdown.builder().status(s.name()).count(statusCounts.getOrDefault(s, 0L).intValue()).build())
                .toList();

        // Revenue chart (last 7 days)
        LocalDate today = LocalDate.now();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        List<VendorDashboardDto.RevenueChartPoint> revenueChart = new ArrayList<>();
        for (int i = 6; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            LocalDateTime start = date.atStartOfDay();
            LocalDateTime end = date.plusDays(1).atStartOfDay();
            List<Order> dayOrders = allOrders.stream()
                    .filter(o -> o.getCreatedAt() != null && !o.getCreatedAt().isBefore(start) && o.getCreatedAt().isBefore(end))
                    .toList();
            BigDecimal dayRevenue = dayOrders.stream().map(Order::getTotalAmount).reduce(BigDecimal.ZERO, BigDecimal::add);
            revenueChart.add(VendorDashboardDto.RevenueChartPoint.builder()
                    .date(date.format(formatter))
                    .revenue(dayRevenue)
                    .orders(dayOrders.size())
                    .build());
        }

        // Recent orders with buyer names
        Set<UUID> buyerIds = recentOrders.stream().map(Order::getBuyerId).collect(Collectors.toSet());
        Map<UUID, String> buyerNames = userRepository.findByIdIn(new ArrayList<>(buyerIds)).stream()
                .collect(Collectors.toMap(User::getId, u -> u.getName() != null ? u.getName() : "Unknown"));

        List<VendorDashboardDto.VendorOrderDto> recentOrderDtos = recentOrders.stream().map(o ->
                VendorDashboardDto.VendorOrderDto.builder()
                        .id(o.getId().toString())
                        .orderNumber(o.getOrderNumber())
                        .customerName(buyerNames.getOrDefault(o.getBuyerId(), "Unknown"))
                        .total(o.getTotalAmount())
                        .status(o.getStatus().name())
                        .items(o.getItems().size())
                        .createdAt(o.getCreatedAt() != null ? o.getCreatedAt().toString() : "")
                        .build()
        ).toList();

        // Top products (approximate from order items)
        Map<UUID, String> productNames = new HashMap<>();
        Map<UUID, Integer> productSales = new HashMap<>();
        Map<UUID, BigDecimal> productRevenue = new HashMap<>();
        for (Order order : allOrders) {
            for (var item : order.getItems()) {
                UUID pid = item.getProductId();
                productNames.put(pid, item.getProductName() != null ? item.getProductName() : "Unknown");
                productSales.merge(pid, item.getQuantity(), Integer::sum);
                productRevenue.merge(pid, item.getTotalPrice(), BigDecimal::add);
            }
        }
        List<VendorDashboardDto.TopProductDto> topProducts = productSales.entrySet().stream()
                .sorted(Map.Entry.<UUID, Integer>comparingByValue().reversed())
                .limit(5)
                .map(e -> VendorDashboardDto.TopProductDto.builder()
                        .id(e.getKey().toString())
                        .name(productNames.getOrDefault(e.getKey(), "Unknown"))
                        .sales(e.getValue())
                        .revenue(productRevenue.getOrDefault(e.getKey(), BigDecimal.ZERO))
                        .stock(0)
                        .build())
                .toList();

        // Shops
        List<ShopSummaryDto> shops = vendor.getShops().stream()
                .map(shopMapper::toSummary)
                .toList();

        double conversionRate = totalOrders > 0 && totalProducts > 0 ? Math.min((totalOrders * 100.0) / (totalProducts * 10.0), 100.0) : 0.0;

        return VendorDashboardDto.builder()
                .totalRevenue(totalRevenue)
                .pendingPayout(pendingPayout)
                .totalOrders((int) totalOrders)
                .totalProducts((int) totalProducts)
                .conversionRate(conversionRate)
                .revenueChange(revenueChange)
                .ordersChange(ordersChange)
                .revenueChart(revenueChart)
                .orderStatusBreakdown(orderStatusBreakdown)
                .topProducts(topProducts)
                .recentOrders(recentOrderDtos)
                .shops(shops)
                .trafficSources(Collections.emptyList())
                .build();
    }

    @Transactional(readOnly = true)
    public VendorAnalyticsDto buildAnalytics(UUID vendorId, String period) {
        Vendor vendor = vendorRepository.findById(vendorId).orElse(null);
        if (vendor == null) return VendorAnalyticsDto.empty(period);

        List<Order> allOrders = orderRepository.findByVendorId(vendorId, org.springframework.data.domain.Pageable.unpaged()).getContent();

        BigDecimal revenue = allOrders.stream().map(Order::getTotalAmount).reduce(BigDecimal.ZERO, BigDecimal::add);
        int orders = allOrders.size();
        BigDecimal avgOrderValue = orders > 0 ? revenue.divide(BigDecimal.valueOf(orders), 2, RoundingMode.HALF_UP) : BigDecimal.ZERO;

        return VendorAnalyticsDto.builder()
                .period(period)
                .revenue(revenue)
                .orders(orders)
                .visitors(orders * 3) // rough estimate
                .conversionRate(orders > 0 ? 2.5 : 0.0)
                .averageOrderValue(avgOrderValue)
                .topCategories(Collections.emptyList())
                .shopPerformance(Collections.emptyList())
                .build();
    }
}
