package com.shopconnect.backend.notification.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NotificationEmailService {

    private final EmailService emailService;

    public void sendOrderConfirmation(String to, String orderNumber, String total) {
        String subject = "Order Confirmation - " + orderNumber;
        String body = "<h1>Thank you for your order!</h1>"
                + "<p>Order Number: <strong>" + orderNumber + "</strong></p>"
                + "<p>Total: " + total + "</p>";
        try {
            emailService.sendHtmlEmail(to, subject, body);
        } catch (Exception e) {
            throw new RuntimeException("Failed to send email", e);
        }
    }

    public void sendWelcomeEmail(String to, String name) {
        String subject = "Welcome to ShopConnect!";
        String body = "<h1>Hello " + name + ",</h1><p>Welcome to ShopConnect!</p>";
        try {
            emailService.sendHtmlEmail(to, subject, body);
        } catch (Exception e) {
            throw new RuntimeException("Failed to send email", e);
        }
    }
}
