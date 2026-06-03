package com.shopconnect.backend.notification.service;

import com.shopconnect.backend.notification.domain.Notification;
import com.shopconnect.backend.notification.dto.NotificationResponse;
import com.shopconnect.backend.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final JavaMailSender mailSender;

    @Value("${app.base-url:http://localhost:3000}")
    private String appBaseUrl;

    @Transactional(readOnly = true)
    public Page<NotificationResponse> findByUserId(UUID userId, Pageable pageable) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId, pageable)
                .map(this::toResponse);
    }

    @Transactional
    public NotificationResponse create(UUID userId, String type, String title, String message, String actionUrl) {
        Notification notification = Notification.builder()
                .userId(userId)
                .type(type)
                .title(title)
                .message(message)
                .actionUrl(actionUrl)
                .isRead(false)
                .createdAt(LocalDateTime.now())
                .build();
        notification = notificationRepository.save(notification);
        return toResponse(notification);
    }

    @Transactional
    public void markAsRead(UUID id) {
        notificationRepository.findById(id).ifPresent(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
    }

    @Transactional
    public void markAllAsRead(UUID userId) {
        notificationRepository.findByUserIdOrderByCreatedAtDesc(userId, Pageable.unpaged())
                .forEach(n -> {
                    n.setRead(true);
                    notificationRepository.save(n);
                });
    }

    @Transactional(readOnly = true)
    public long countUnread(UUID userId) {
        return notificationRepository.countByUserIdAndIsReadFalse(userId);
    }

    @Transactional
    public void sendOrderCreatedNotification(UUID userId, String email, String userName, 
            String orderNumber, String totalAmount, String paymentMethod) {
        create(userId, "ORDER_CREATED", "Commande reçue ✅",
                "Votre commande #" + orderNumber + " a bien été enregistrée.",
                "/orders/" + orderNumber);

        sendEmail(email, "Votre commande #" + orderNumber + " a été reçue",
                buildOrderEmailBody(userName, orderNumber, totalAmount, paymentMethod));
    }

    @Transactional
    public void sendOrderConfirmedNotification(UUID userId, String email, String userName, String orderNumber) {
        create(userId, "ORDER_CONFIRMED", "Paiement confirmé",
                "Le paiement de votre commande #" + orderNumber + " a été validé.",
                "/orders/" + orderNumber);

        sendEmail(email, "Paiement confirmé – Commande #" + orderNumber,
                buildPaymentConfirmationBody(userName, orderNumber));
    }

    @Transactional
    public void sendOrderCancelledNotification(UUID userId, String email, String userName, 
            String orderNumber, String reason) {
        create(userId, "ORDER_CANCELLED", "Commande annulée",
                "Votre commande #" + orderNumber + " a été annulée.",
                "/orders/" + orderNumber);

        sendEmail(email, "Commande #" + orderNumber + " annulée",
                buildCancellationBody(userName, orderNumber, reason));
    }

    @Transactional
    public void sendShippingNotification(UUID userId, String email, String userName, 
            String orderNumber, String trackingNumber) {
        create(userId, "ORDER_SHIPPED", "Commande expédiée 🚚",
                "Votre commande #" + orderNumber + " est en route !",
                "/orders/" + orderNumber);

        sendEmail(email, "Votre commande #" + orderNumber + " est en route !",
                buildShippingBody(userName, orderNumber, trackingNumber));
    }

    @Transactional
    public void sendWelcomeNotification(UUID userId, String email, String userName, String role) {
        create(userId, "USER_REGISTERED", "Bienvenue sur ShopConnect !",
                "Merci de vous être inscrit. Découvrez notre plateforme.",
                role.equals("VENDOR") ? "/seller/dashboard" : "/account");

        String subject = role.equals("VENDOR") 
                ? "Bienvenue vendeur sur ShopConnect !" 
                : "Bienvenue sur ShopConnect !";
        sendEmail(email, subject, buildWelcomeBody(userName, role));
    }

    @Transactional
    public void sendPasswordResetNotification(UUID userId, String email, String resetLink) {
        create(userId, "PASSWORD_RESET", "Réinitialisation de mot de passe",
                "Un lien de réinitialisation a été envoyé à votre email.",
                null);

        sendEmail(email, "Réinitialisation de mot de passe",
                buildPasswordResetBody(resetLink));
    }

    private void sendEmail(String to, String subject, String body) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            mailSender.send(message);
            log.info("Email sent to: {}", to);
        } catch (Exception e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage());
        }
    }

    private String buildOrderEmailBody(String userName, String orderNumber, String amount, String method) {
        return String.format(
                "Bonjour %s,\n\n" +
                "Votre commande #%s a été reçue avec succès.\n\n" +
                "Montant: %s\n" +
                "Méthode de paiement: %s\n\n" +
                "Vous pouvez suivre l'état de votre commande sur votre tableau de bord.\n\n" +
                "Cordialement,\nL'équipe ShopConnect",
                userName, orderNumber, amount, method);
    }

    private String buildPaymentConfirmationBody(String userName, String orderNumber) {
        return String.format(
                "Bonjour %s,\n\n" +
                "Le paiement de votre commande #%s a été confirmé.\n\n" +
                "Votre commande sera bientôt préparée et expédiée.\n\n" +
                "Cordialement,\nL'équipe ShopConnect",
                userName, orderNumber);
    }

    private String buildCancellationBody(String userName, String orderNumber, String reason) {
        return String.format(
                "Bonjour %s,\n\n" +
                "Votre commande #%s a été annulée.\n\n" +
                "Raison: %s\n\n" +
                "Si vous avez des questions, n'hésitez pas à nous contacter.\n\n" +
                "Cordialement,\nL'équipe ShopConnect",
                userName, orderNumber, reason != null ? reason : "Non spécifiée");
    }

    private String buildShippingBody(String userName, String orderNumber, String trackingNumber) {
        return String.format(
                "Bonjour %s,\n\n" +
                "Votre commande #%s a été expédiée !\n\n" +
                "Numéro de suivi: %s\n\n" +
                "Vous pouvez suivre votre livraison en utilisant ce numéro.\n\n" +
                "Cordialement,\nL'équipe ShopConnect",
                userName, orderNumber, trackingNumber);
    }

    private String buildWelcomeBody(String userName, String role) {
        String dashboardUrl = role.equals("VENDOR") ? appBaseUrl + "/seller/dashboard" : appBaseUrl + "/account";
        return String.format(
                "Bonjour %s,\n\n" +
                "Bienvenue sur ShopConnect !\n\n" +
                "Nous sommes ravis de vous accueillir parmi nous.\n\n" +
                "Accédez à votre tableau de bord: %s\n\n" +
                "Cordialement,\nL'équipe ShopConnect",
                userName, dashboardUrl);
    }

    private String buildPasswordResetBody(String resetLink) {
        return String.format(
                "Bonjour,\n\n" +
                "Vous avez demandé une réinitialisation de votre mot de passe.\n\n" +
                "Cliquez sur le lien ci-dessous pour réinitialiser votre mot de passe:\n\n" +
                "%s\n\n" +
                "Ce lien expirera dans 1 heure.\n\n" +
                "Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.\n\n" +
                "Cordialement,\nL'équipe ShopConnect",
                resetLink);
    }

    private NotificationResponse toResponse(Notification notification) {
        return NotificationResponse.builder()
                .id(notification.getId())
                .userId(notification.getUserId())
                .type(notification.getType())
                .title(notification.getTitle())
                .message(notification.getMessage())
                .actionUrl(notification.getActionUrl())
                .read(notification.isRead())
                .createdAt(notification.getCreatedAt())
                .build();
    }
}
