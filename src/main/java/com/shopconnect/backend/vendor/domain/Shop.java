package com.shopconnect.backend.vendor.domain;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "shops", indexes = {
    @Index(name = "idx_shop_vendor", columnList = "vendorId"),
    @Index(name = "idx_shop_slug", columnList = "slug", unique = true),
    @Index(name = "idx_shop_status", columnList = "status")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class Shop {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vendorId", nullable = false)
    private Vendor vendor;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String slug;

    private String logo;
    private String banner;

    @Column(length = 2000)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ShopStatus status;

    private String domain;
    private String themePrimaryColor;
    private String themeAccentColor;
    private String themeLayout;

    private String email;
    private String phone;

    @Column(nullable = false)
    private int productCount;

    @Column(nullable = false)
    private int orderCount;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal revenue;

    @Column(nullable = false, precision = 3, scale = 2)
    private BigDecimal rating;

    @Column(nullable = false)
    private int reviewCount;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (status == null) status = ShopStatus.PENDING_REVIEW;
        if (revenue == null) revenue = BigDecimal.ZERO;
        if (rating == null) rating = BigDecimal.ZERO;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
