package com.shopconnect.backend.order.service;

import com.shopconnect.backend.order.domain.Order;
import com.shopconnect.backend.order.dto.OrderResponse;
import com.shopconnect.backend.order.mapper.OrderMapper;
import com.shopconnect.backend.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderMapper orderMapper;

    @Transactional(readOnly = true)
    public Page<OrderResponse> findAll(Pageable pageable) {
        return orderRepository.findAll(pageable).map(orderMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<OrderResponse> findById(UUID id) {
        return orderRepository.findById(id).map(orderMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<OrderResponse> findByBuyerId(UUID buyerId, Pageable pageable) {
        return orderRepository.findByBuyerId(buyerId, pageable).map(orderMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<OrderResponse> findByVendorId(UUID vendorId, Pageable pageable) {
        return orderRepository.findByVendorId(vendorId, pageable).map(orderMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<OrderResponse> findByShopId(UUID shopId, Pageable pageable) {
        return orderRepository.findByShopId(shopId, pageable).map(orderMapper::toResponse);
    }

    @Transactional
    public OrderResponse shipOrder(UUID orderId, String trackingNumber, String carrier) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(com.shopconnect.backend.order.domain.OrderStatus.SHIPPED);
        order.setTrackingNumber(trackingNumber);
        order.setCarrier(carrier);
        order.setShippedAt(java.time.LocalDateTime.now());
        return orderMapper.toResponse(orderRepository.save(order));
    }

    @Transactional
    public OrderResponse updateStatus(UUID orderId, com.shopconnect.backend.order.domain.OrderStatus status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        if (status == com.shopconnect.backend.order.domain.OrderStatus.DELIVERED) {
            order.setDeliveredAt(java.time.LocalDateTime.now());
        }
        return orderMapper.toResponse(orderRepository.save(order));
    }

    @Transactional
    public OrderResponse cancelOrder(UUID orderId, String reason) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        com.shopconnect.backend.order.domain.OrderStatus s = order.getStatus();
        if (s == com.shopconnect.backend.order.domain.OrderStatus.SHIPPED
                || s == com.shopconnect.backend.order.domain.OrderStatus.DELIVERED) {
            throw new IllegalStateException("Cannot cancel an order that has already been shipped or delivered");
        }
        order.setStatus(com.shopconnect.backend.order.domain.OrderStatus.CANCELLED);
        if (reason != null) order.setNotes(reason);
        return orderMapper.toResponse(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public java.util.List<java.util.Map<String, Object>> getTracking(UUID orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        java.util.List<java.util.Map<String, Object>> events = new java.util.ArrayList<>();
        events.add(java.util.Map.of(
                "status", "PENDING",
                "description", "Order placed",
                "timestamp", order.getCreatedAt() != null ? order.getCreatedAt().toString() : ""
        ));
        if (order.getStatus() != com.shopconnect.backend.order.domain.OrderStatus.PENDING) {
            events.add(java.util.Map.of(
                    "status", order.getStatus().name(),
                    "description", "Order " + order.getStatus().name().toLowerCase(),
                    "timestamp", order.getUpdatedAt() != null ? order.getUpdatedAt().toString() : "",
                    "trackingNumber", order.getTrackingNumber() != null ? order.getTrackingNumber() : "",
                    "carrier", order.getCarrier() != null ? order.getCarrier() : ""
            ));
        }
        return events;
    }
}
