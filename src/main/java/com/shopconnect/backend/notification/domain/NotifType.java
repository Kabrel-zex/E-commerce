package com.shopconnect.backend.notification.domain;

public enum NotifType {
    ORDER_CREATED,
    ORDER_CONFIRMED,
    ORDER_CANCELLED,
    PAYMENT_SUCCESS,
    PAYMENT_FAILED,
    PAYMENT_REFUNDED,
    SHIPPED,
    DELIVERED,
    OTP_REQUESTED,
    PASSWORD_RESET,
    USER_REGISTERED
}
