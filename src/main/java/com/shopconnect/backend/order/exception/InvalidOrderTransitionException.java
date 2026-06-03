package com.shopconnect.backend.order.exception;

import com.shopconnect.backend.order.domain.OrderStatus;

public class InvalidOrderTransitionException extends RuntimeException {
    public InvalidOrderTransitionException(OrderStatus from, OrderStatus to) {
        super(String.format("Invalid order status transition: %s → %s", from, to));
    }
}
