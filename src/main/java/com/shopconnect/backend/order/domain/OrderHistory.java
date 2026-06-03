package com.shopconnect.backend.order.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "order_history", indexes = {
    @Index(name = "idx_oh_order", columnList = "orderId"),
    @Index(name = "idx_oh_timestamp", columnList = "timestamp")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class OrderHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID orderId;

    @Column(nullable = false)
    private String status;

    private String description;

    private UUID changedBy;

    private LocalDateTime timestamp;

    @PrePersist
    protected void onCreate() {
        timestamp = LocalDateTime.now();
    }
}
