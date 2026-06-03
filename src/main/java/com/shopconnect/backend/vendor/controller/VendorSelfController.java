package com.shopconnect.backend.vendor.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.order.dto.OrderResponse;
import com.shopconnect.backend.order.service.OrderService;
import com.shopconnect.backend.product.dto.ProductResponse;
import com.shopconnect.backend.product.service.ProductService;
import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.vendor.dto.VendorAnalyticsDto;
import com.shopconnect.backend.vendor.dto.VendorDashboardDto;
import com.shopconnect.backend.vendor.dto.VendorResponse;
import com.shopconnect.backend.vendor.service.VendorDashboardService;
import com.shopconnect.backend.vendor.service.VendorService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/vendors/me")
@RequiredArgsConstructor
@PreAuthorize("hasRole('VENDOR')")
public class VendorSelfController {

    private final VendorService vendorService;
    private final VendorDashboardService vendorDashboardService;
    private final ProductService productService;
    private final OrderService orderService;

    @GetMapping
    public ResponseEntity<ApiResponse<VendorResponse>> profile(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return vendorService.findByUserId(user.getId())
                .map(v -> ResponseEntity.ok(ApiResponse.ok(v)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<VendorDashboardDto>> dashboard(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return vendorService.findByUserId(user.getId())
                .map(v -> ResponseEntity.ok(ApiResponse.ok(vendorDashboardService.buildDashboard(v.getId()))))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/analytics")
    public ResponseEntity<ApiResponse<VendorAnalyticsDto>> analytics(
            Authentication authentication,
            @RequestParam(defaultValue = "month") String period) {
        User user = (User) authentication.getPrincipal();
        return vendorService.findByUserId(user.getId())
                .map(v -> ResponseEntity.ok(ApiResponse.ok(vendorDashboardService.buildAnalytics(v.getId(), period))))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/products")
    public ResponseEntity<ApiResponse<PagedResponse<ProductResponse>>> products(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        User user = (User) authentication.getPrincipal();
        return vendorService.findByUserId(user.getId())
                .map(v -> {
                    Page<ProductResponse> products = productService.findByVendorId(v.getId(), PageRequest.of(page, size));
                    return ResponseEntity.ok(ApiResponse.ok(toPaged(products)));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/orders")
    public ResponseEntity<ApiResponse<PagedResponse<OrderResponse>>> orders(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        User user = (User) authentication.getPrincipal();
        return vendorService.findByUserId(user.getId())
                .map(v -> {
                    Page<OrderResponse> orders = orderService.findByVendorId(v.getId(), PageRequest.of(page, size));
                    return ResponseEntity.ok(ApiResponse.ok(toPaged(orders)));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/orders/{orderId}/ship")
    public ResponseEntity<ApiResponse<OrderResponse>> shipOrder(
            Authentication authentication,
            @PathVariable UUID orderId,
            @RequestBody java.util.Map<String, String> body) {
        return ResponseEntity.ok(ApiResponse.ok(
                orderService.shipOrder(orderId, body.get("trackingNumber"), body.get("carrier"))));
    }

    @PatchMapping("/orders/{orderId}/status")
    public ResponseEntity<ApiResponse<OrderResponse>> updateOrderStatus(
            @PathVariable UUID orderId,
            @RequestBody java.util.Map<String, String> body) {
        com.shopconnect.backend.order.domain.OrderStatus status =
                com.shopconnect.backend.order.domain.OrderStatus.valueOf(body.get("status"));
        return ResponseEntity.ok(ApiResponse.ok(orderService.updateStatus(orderId, status)));
    }

    @GetMapping("/top-products")
    public ResponseEntity<ApiResponse<VendorDashboardDto>> topProducts(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return vendorService.findByUserId(user.getId())
                .map(v -> ResponseEntity.ok(ApiResponse.ok(vendorDashboardService.buildDashboard(v.getId()))))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/export")
    public ResponseEntity<ApiResponse<String>> export(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return vendorService.findByUserId(user.getId())
                .map(v -> {
                    var orders = orderService.findByVendorId(v.getId(), org.springframework.data.domain.Pageable.unpaged()).getContent();
                    StringBuilder csv = new StringBuilder("OrderNumber,Status,Total,TrackingNumber,Carrier,CreatedAt\n");
                    for (var order : orders) {
                        csv.append(String.format("%s,%s,%s,%s,%s,%s\n",
                                order.getOrderNumber(),
                                order.getStatus(),
                                order.getTotal(),
                                order.getTrackingNumber() != null ? order.getTrackingNumber() : "",
                                order.getCarrier() != null ? order.getCarrier() : "",
                                order.getCreatedAt()));
                    }
                    return ResponseEntity.ok(ApiResponse.ok(csv.toString()));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    private <T> PagedResponse<T> toPaged(Page<T> page) {
        return PagedResponse.<T>builder()
                .content(page.getContent())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .first(page.isFirst())
                .last(page.isLast())
                .build();
    }
}
