package com.shopconnect.backend.inventory.repository;

import com.shopconnect.backend.inventory.domain.InventoryItem;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface InventoryItemRepository extends JpaRepository<InventoryItem, UUID> {
    Optional<InventoryItem> findByProductId(UUID productId);
    Page<InventoryItem> findByShopId(UUID shopId, Pageable pageable);
    List<InventoryItem> findByQuantityLessThan(int threshold);
}
