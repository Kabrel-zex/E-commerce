package com.shopconnect.backend.inventory.service;

import com.shopconnect.backend.inventory.domain.InventoryItem;
import com.shopconnect.backend.inventory.domain.StockMovement;
import com.shopconnect.backend.inventory.domain.StockMovementType;
import com.shopconnect.backend.inventory.dto.InventoryItemResponse;
import com.shopconnect.backend.inventory.mapper.InventoryItemMapper;
import com.shopconnect.backend.inventory.repository.InventoryItemRepository;
import com.shopconnect.backend.inventory.repository.StockMovementRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class InventoryService {

    private final InventoryItemRepository inventoryRepository;
    private final StockMovementRepository stockMovementRepository;
    private final InventoryItemMapper inventoryMapper;

    @Transactional(readOnly = true)
    public Page<InventoryItemResponse> findAll(Pageable pageable) {
        return inventoryRepository.findAll(pageable).map(inventoryMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<InventoryItemResponse> findById(UUID id) {
        return inventoryRepository.findById(id).map(inventoryMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<InventoryItemResponse> findByProductId(UUID productId) {
        return inventoryRepository.findByProductId(productId).map(inventoryMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<InventoryItemResponse> findByShopId(UUID shopId, Pageable pageable) {
        return inventoryRepository.findByShopId(shopId, pageable).map(inventoryMapper::toResponse);
    }

    @Transactional
    public InventoryItemResponse updateStock(UUID productId, int quantity, String reason, UUID operatorId) {
        InventoryItem item = inventoryRepository.findByProductId(productId)
                .orElseGet(() -> InventoryItem.builder()
                        .productId(productId)
                        .quantity(0)
                        .lowStockThreshold(10)
                        .build());

        int oldQuantity = item.getQuantity();
        item.setQuantity(oldQuantity + quantity);
        item.setUpdatedAt(LocalDateTime.now());
        item = inventoryRepository.save(item);

        StockMovement movement = StockMovement.builder()
                .productId(productId)
                .quantity(quantity)
                .type(quantity > 0 ? StockMovementType.IN : StockMovementType.OUT)
                .reason(reason)
                .orderId(null)
                .createdAt(LocalDateTime.now())
                .build();
        stockMovementRepository.save(movement);

        log.info("Stock updated: productId={}, old={}, new={}, reason={}", 
                productId, oldQuantity, item.getQuantity(), reason);

        return inventoryMapper.toResponse(item);
    }

    @Transactional
    public boolean reserveStock(UUID productId, int quantity, UUID orderId) {
        InventoryItem item = inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new RuntimeException("Product not found in inventory"));

        if (item.getQuantity() < quantity) {
            log.warn("Insufficient stock for reservation: productId={}, available={}, requested={}", 
                    productId, item.getQuantity(), quantity);
            return false;
        }

        item.setQuantity(item.getQuantity() - quantity);
        item.setUpdatedAt(LocalDateTime.now());
        inventoryRepository.save(item);

        StockMovement movement = StockMovement.builder()
                .productId(productId)
                .quantity(-quantity)
                .type(StockMovementType.RESERVATION)
                .reason("Order reservation")
                .orderId(orderId)
                .createdAt(LocalDateTime.now())
                .build();
        stockMovementRepository.save(movement);

        log.info("Stock reserved: productId={}, quantity={}, orderId={}", productId, quantity, orderId);
        return true;
    }

    @Transactional
    public void releaseReservation(UUID productId, int quantity, UUID orderId) {
        InventoryItem item = inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new RuntimeException("Product not found in inventory"));

        item.setQuantity(item.getQuantity() + quantity);
        item.setUpdatedAt(LocalDateTime.now());
        inventoryRepository.save(item);

        StockMovement movement = StockMovement.builder()
                .productId(productId)
                .quantity(quantity)
                .type(StockMovementType.RESERVATION_RELEASED)
                .reason("Order cancellation/timeout")
                .orderId(orderId)
                .createdAt(LocalDateTime.now())
                .build();
        stockMovementRepository.save(movement);

        log.info("Stock reservation released: productId={}, quantity={}, orderId={}", 
                productId, quantity, orderId);
    }

    @Transactional
    public void confirmReservation(UUID productId, int quantity, UUID orderId) {
        StockMovement movement = StockMovement.builder()
                .productId(productId)
                .quantity(-quantity)
                .type(StockMovementType.RESERVATION_CONFIRMED)
                .reason("Payment confirmed")
                .orderId(orderId)
                .createdAt(LocalDateTime.now())
                .build();
        stockMovementRepository.save(movement);

        log.info("Stock reservation confirmed: productId={}, quantity={}, orderId={}", 
                productId, quantity, orderId);
    }

    @Transactional
    public InventoryItemResponse save(InventoryItem item) {
        return inventoryMapper.toResponse(inventoryRepository.save(item));
    }

    @Transactional
    public void deleteById(UUID id) {
        inventoryRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public boolean isLowStock(UUID productId) {
        return inventoryRepository.findByProductId(productId)
                .map(item -> item.getQuantity() <= item.getLowStockThreshold())
                .orElse(false);
    }

    @Transactional(readOnly = true)
    public boolean isOutOfStock(UUID productId) {
        return inventoryRepository.findByProductId(productId)
                .map(item -> item.getQuantity() <= 0)
                .orElse(true);
    }
}
