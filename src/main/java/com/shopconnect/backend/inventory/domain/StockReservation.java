package com.shopconnect.backend.inventory.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "stock_reservations", indexes = {
    @Index(name = "idx_sr_product", columnList = "productId"),
    @Index(name = "idx_sr_order", columnList = "orderId"),
    @Index(name = "idx_sr_expires", columnList = "expiresAt")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class StockReservation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID productId;

    @Column(nullable = false)
    private UUID orderId;

    @Column(nullable = false)
    private int quantity;

    @Builder.Default
    private boolean active = true;

    private LocalDateTime expiresAt;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
