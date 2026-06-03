package com.shopconnect.backend.order.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.order.domain.Order;
import com.shopconnect.backend.order.domain.OrderStatus;
import com.shopconnect.backend.order.dto.OrderResponse;
import com.shopconnect.backend.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/vendor/orders")
@RequiredArgsConstructor
@PreAuthorize("hasRole('VENDOR')")
public class VendorOrderController {

    private final OrderRepository orderRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<OrderResponse>>> listVendorOrders(
            @RequestParam UUID vendorId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Order> orders = orderRepository.findByVendorId(vendorId, PageRequest.of(page, size));
        PagedResponse<OrderResponse> response = PagedResponse.<OrderResponse>builder()
                .content(orders.getContent().stream().map(this::toResponse).toList())
                .page(orders.getNumber())
                .size(orders.getSize())
                .totalElements(orders.getTotalElements())
                .totalPages(orders.getTotalPages())
                .first(orders.isFirst())
                .last(orders.isLast())
                .build();
        return ResponseEntity.ok(ApiResponse.ok(response));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<OrderResponse>> updateOrderStatus(
            @PathVariable UUID id,
            @RequestParam String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Order not found"));
        order.setStatus(OrderStatus.valueOf(status));
        orderRepository.save(order);
        return ResponseEntity.ok(ApiResponse.ok(toResponse(order)));
    }

    private OrderResponse toResponse(Order order) {
        return OrderResponse.builder()
                .id(order.getId())
                .orderNumber(order.getOrderNumber())
                .buyerId(order.getBuyerId())
                .vendorId(order.getVendorId())
                .status(order.getStatus().toString())
                .subtotal(order.getTotalAmount())
                .currency(order.getCurrency())
                .createdAt(order.getCreatedAt())
                .build();
    }
}
