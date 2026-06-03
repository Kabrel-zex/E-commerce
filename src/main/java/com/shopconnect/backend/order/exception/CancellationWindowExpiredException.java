package com.shopconnect.backend.order.exception;

public class CancellationWindowExpiredException extends RuntimeException {
    public CancellationWindowExpiredException(String message) {
        super(message);
    }
}
