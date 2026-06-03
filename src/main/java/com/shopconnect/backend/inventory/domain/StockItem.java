package com.shopconnect.backend.inventory.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "stock_items",
       indexes = {
           @Index(name = "idx_stock_product_id", columnList = "productId"),
           @Index(name = "idx_stock_vendor_id", columnList = "vendorId"),
           @Index(name = "idx_stock_available", columnList = "available"),
           @Index(name = "idx_stock_low_alert", columnList = "isBelowAlert")
       },
       uniqueConstraints = @UniqueConstraint(
           name = "uk_stock_product_variant",
           columnNames = {"productId", "variantId"}
       ))
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class StockItem {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(updatable = false, nullable = false)
    private UUID id;

    @Column(nullable = false)
    private UUID productId;

    @Column
    private UUID variantId;

    @Column(nullable = false)
    private UUID vendorId;

    @Column(length = 100)
    private String sku;

    @Column(nullable = false)
    @Builder.Default
    private int totalStock = 0;

    @Column(nullable = false)
    @Builder.Default
    private int reserved = 0;

    @Column(nullable = false)
    @Builder.Default
    private int available = 0;

    @Column(nullable = false)
    @Builder.Default
    private int alertThreshold = 5;

    @Column(nullable = false)
    @Builder.Default
    private boolean isBelowAlert = false;

    @Column(nullable = false)
    @Builder.Default
    private boolean alertSent = false;

    @Column(length = 100)
    private String location;

    @Column(nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(nullable = false)
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    void onUpdate() { this.updatedAt = LocalDateTime.now(); }

    public void recompute() {
        this.available = Math.max(0, this.totalStock - this.reserved);
        this.isBelowAlert = this.available <= this.alertThreshold && this.available > 0;
    }

    public boolean isOutOfStock() { return this.available == 0; }
}
