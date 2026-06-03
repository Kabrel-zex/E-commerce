package com.shopconnect.backend.inventory.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class InventoryItemResponse {
    private UUID id;
    private UUID productId;
    private String productName;
    private String sku;
    private int quantity;
    private int lowStockThreshold;
    private boolean lowStockAlert;
    private UUID shopId;
    private LocalDateTime updatedAt;
}
