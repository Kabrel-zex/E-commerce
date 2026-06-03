package com.shopconnect.backend.order.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Data
public class OrderCreateRequest {
    @NotNull
    private UUID buyerId;
    @NotNull
    private UUID vendorId;
    private UUID shopId;
    @NotBlank
    private String paymentMethod;
    @NotEmpty
    private List<OrderItemRequest> items;
    @NotNull
    private BigDecimal shippingAmount;
    private String notes;
    private DeliveryAddressDto deliveryAddress;
}
