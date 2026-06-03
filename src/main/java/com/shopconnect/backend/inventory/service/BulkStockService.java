package com.shopconnect.backend.inventory.service;

import com.shopconnect.backend.inventory.domain.InventoryItem;
import com.shopconnect.backend.inventory.domain.StockMovement;
import com.shopconnect.backend.inventory.domain.StockMovementType;
import com.shopconnect.backend.inventory.repository.InventoryItemRepository;
import com.shopconnect.backend.inventory.repository.StockMovementRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class BulkStockService {

    private final InventoryItemRepository inventoryItemRepository;
    private final StockMovementRepository stockMovementRepository;

    @Transactional
    public void bulkUpdate(Map<UUID, Integer> updates, UUID vendorId, String reason) {
        for (Map.Entry<UUID, Integer> entry : updates.entrySet()) {
            UUID productId = entry.getKey();
            int delta = entry.getValue();

            InventoryItem item = inventoryItemRepository.findByProductId(productId)
                    .orElse(InventoryItem.builder()
                            .productId(productId)
                            .quantity(0)
                            .build());

            int oldQty = item.getQuantity();
            item.setQuantity(oldQty + delta);
            inventoryItemRepository.save(item);

            StockMovement movement = StockMovement.builder()
                    .inventoryItemId(item.getId())
                    .productId(productId)
                    .quantity(delta)
                    .type(delta > 0 ? StockMovementType.ADJUSTMENT : StockMovementType.OUT)
                    .reason(reason)
                    .build();
            stockMovementRepository.save(movement);

            log.info("Bulk stock update: productId={}, delta={}, old={}, new={}", productId, delta, oldQty, item.getQuantity());
        }
    }

    @Transactional(readOnly = true)
    public List<InventoryItem> getLowStock(int threshold) {
        return inventoryItemRepository.findByQuantityLessThan(threshold);
    }
}
