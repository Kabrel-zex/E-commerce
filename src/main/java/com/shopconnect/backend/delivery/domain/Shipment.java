package com.shopconnect.backend.delivery.domain;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "shipments", indexes = {
    @Index(name = "idx_shipment_order",    columnList = "orderId"),
    @Index(name = "idx_shipment_tracking", columnList = "trackingNumber"),
    @Index(name = "idx_shipment_status",   columnList = "status")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class Shipment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID orderId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CarrierType carrier;

    @Column(unique = true)
    private String trackingNumber;

    private String labelUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ShipmentStatus status;

    private String fromCity;
    private String toCity;

    @Column(precision = 8, scale = 3)
    private BigDecimal weight;

    @Column(precision = 12, scale = 2)
    private BigDecimal shippingCost;

    private LocalDate estimatedDelivery;

    @Builder.Default
    private boolean active = true;

    @Builder.Default
    private boolean delivered = false;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
