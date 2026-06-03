package com.shopconnect.backend.product.service;

import com.shopconnect.backend.product.domain.ProductVariant;
import com.shopconnect.backend.inventory.domain.StockMovement;
import com.shopconnect.backend.inventory.repository.StockMovementRepository;
import com.shopconnect.backend.product.repository.ProductVariantRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class StockService {

    private final ProductVariantRepository variantRepository;
    private final StockMovementRepository stockMovementRepository;

    @Value("${stock.low-threshold:5}")
    private int lowStockThreshold;

    @Transactional
    public void reserveStock(UUID productId, UUID variantId, int qty) {
        ProductVariant variant = getVariantOrThrow(variantId);
        checkAvailability(variant, qty);

        variant.setStock(variant.getStock() - qty);
        variantRepository.save(variant);

        persist(productId, variantId, -qty, "RESERVATION", null);
        checkLowStock(productId, variantId, variant.getStock());
        log.info("Stock reserved: variantId={}, qty={}", variantId, qty);
    }

    @Transactional
    public void confirmReservation(UUID productId, UUID variantId, int qty) {
        persist(productId, variantId, 0, "SALE", "confirmed");
        log.info("Reservation confirmed: variantId={}, qty={}", variantId, qty);
    }

    @Transactional
    public void releaseReservation(UUID productId, UUID variantId, int qty) {
        ProductVariant variant = getVariantOrThrow(variantId);
        variant.setStock(variant.getStock() + qty);
        variantRepository.save(variant);

        persist(productId, variantId, qty, "RELEASE", "cancelled");
        log.info("Reservation released: variantId={}, qty={}", variantId, qty);
    }

    @Transactional
    public void incrementStock(UUID variantId, int qty) {
        ProductVariant variant = getVariantOrThrow(variantId);
        variant.setStock(variant.getStock() + qty);
        variantRepository.save(variant);
        persist(variant.getProduct().getId(), variantId, qty, "RESTOCK", null);
        log.info("Stock incremented: variantId={}, qty={}", variantId, qty);
    }

    @Transactional
    public void decrementStock(UUID variantId, int qty) {
        ProductVariant variant = getVariantOrThrow(variantId);
        checkAvailability(variant, qty);
        variant.setStock(variant.getStock() - qty);
        variantRepository.save(variant);
        persist(variant.getProduct().getId(), variantId, -qty, "SALE", null);
        checkLowStock(variant.getProduct().getId(), variantId, variant.getStock());
        log.info("Stock decremented: variantId={}, qty={}", variantId, qty);
    }

    public boolean checkAvailability(UUID variantId, int qty) {
        return getVariantOrThrow(variantId).getStock() >= qty;
    }

    public int getStock(UUID variantId) {
        return getVariantOrThrow(variantId).getStock();
    }

    private void checkAvailability(ProductVariant variant, int qty) {
        if (variant.getStock() < qty) {
            throw new IllegalStateException(
                    String.format("Insufficient stock: available=%d, requested=%d", variant.getStock(), qty));
        }
    }

    private ProductVariant getVariantOrThrow(UUID variantId) {
        return variantRepository.findById(variantId)
                .orElseThrow(() -> new IllegalArgumentException("Variant not found: " + variantId));
    }

    private void persist(UUID productId, UUID variantId, int qty, String type, String ref) {
        stockMovementRepository.save(StockMovement.builder()
                .productId(productId)
                .variantId(variantId)
                .quantity(qty)
                .type(com.shopconnect.backend.inventory.domain.StockMovementType.valueOf(type))
                .reason(ref)
                .createdAt(LocalDateTime.now())
                .build());
    }

    private void checkLowStock(UUID productId, UUID variantId, int currentStock) {
        if (currentStock <= lowStockThreshold) {
            log.warn("LOW STOCK: variantId={}, stock={}", variantId, currentStock);
        }
    }
}
