package com.shopconnect.backend.vendor.domain;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "vendors", indexes = {
    @Index(name = "idx_vendor_user", columnList = "userId", unique = true),
    @Index(name = "idx_vendor_status", columnList = "status"),
    @Index(name = "idx_vendor_slug", columnList = "slug", unique = true)
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class Vendor {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true)
    private UUID userId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(length = 2000)
    private String description;

    private String logo;
    private String banner;
    private String email;
    private String phone;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VendorStatus status;

    @Column(nullable = false, length = 20)
    private String kycStatus;

    @Column(nullable = false)
    private boolean stripeConnected;

    private String payoutMethod;
    private String payoutReference;
    private String bankName;
    private String bankAccount;

    @Column(nullable = false, precision = 5, scale = 4)
    private BigDecimal commissionRate;

    private boolean isSuspended;

    @Builder.Default
    private boolean isActive = true;

    @Column(name = "is_approved")
    private boolean isApproved;

    @Column(nullable = false)
    private int productCount;

    @Column(nullable = false)
    private int shopCount;

    @Column(nullable = false, precision = 3, scale = 2)
    private BigDecimal rating;

    @Column(nullable = false)
    private int reviewCount;

    @OneToMany(mappedBy = "vendor", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @Builder.Default
    private List<Shop> shops = new ArrayList<>();

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (status == null) status = VendorStatus.PENDING;
        if (kycStatus == null) kycStatus = "PENDING";
        if (commissionRate == null) commissionRate = new BigDecimal("0.05");
        if (rating == null) rating = BigDecimal.ZERO;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    

    
}
