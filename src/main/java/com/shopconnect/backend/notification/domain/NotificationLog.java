package com.shopconnect.backend.notification.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "notification_logs", indexes = {
        @Index(name = "idx_nl_user", columnList = "userId"),
        @Index(name = "idx_nl_type", columnList = "type"),
        @Index(name = "idx_nl_status", columnList = "status"),
        @Index(name = "idx_nl_sent_at", columnList = "sentAt DESC")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class NotificationLog {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID userId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NotifType type;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NotifChannel channel;

    private String recipient;

    private String subject;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NotifStatus status;

    private String errorMessage;

    @Column(nullable = false)
    private LocalDateTime sentAt;

    private String metadata;

    @PrePersist
    protected void onCreate() {
        if (sentAt == null) sentAt = LocalDateTime.now();
    }
}
