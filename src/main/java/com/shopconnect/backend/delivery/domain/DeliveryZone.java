package com.shopconnect.backend.delivery.domain;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "delivery_zones", indexes = {
    @Index(name = "idx_dz_country", columnList = "country")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class DeliveryZone {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String name;

    private String country;

    @Column(precision = 12, scale = 2)
    private BigDecimal baseCost;

    @Column(precision = 12, scale = 2)
    private BigDecimal costPerKg;

    @Column(precision = 12, scale = 2)
    private BigDecimal freeShippingThreshold;

    @Builder.Default
    private int estimatedDays = 5;

    @Builder.Default
    private boolean active = true;
}
