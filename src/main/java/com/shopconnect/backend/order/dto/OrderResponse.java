package com.shopconnect.backend.order.dto;

import com.shopconnect.backend.user.dto.AddressDto;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class OrderResponse {
    private UUID id;
    private String orderNumber;
    private String status;
    private UUID buyerId;
    private UUID vendorId;
    private String vendorName;
    private UUID shopId;
    private BigDecimal subtotal;
    private BigDecimal shipping;
    private BigDecimal tax;
    private String currency;
    private BigDecimal discount;
    private BigDecimal total;
    private String paymentMethod;
    private String paymentStatus;
    private String trackingNumber;
    private String carrier;
    private String estimatedDelivery;
    private String notes;
    private boolean paid;
    private AddressDto shippingAddress;
    private AddressDto billingAddress;
    private List<OrderItemResponse> items;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime shippedAt;
    private LocalDateTime deliveredAt;
}
