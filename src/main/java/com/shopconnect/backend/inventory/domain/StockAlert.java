package com.shopconnect.backend.inventory.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "stock_alerts", indexes = {
    @Index(name = "idx_sa_product", columnList = "productId"),
    @Index(name = "idx_sa_vendor", columnList = "vendorId"),
    @Index(name = "idx_sa_resolved", columnList = "resolved")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class StockAlert {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID productId;

    private UUID vendorId;

    @Column(nullable = false)
    private String alertType;

    private String message;

    @Builder.Default
    private boolean resolved = false;

    private LocalDateTime resolvedAt;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
