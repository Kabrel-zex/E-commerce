package com.shopconnect.backend.product.event;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.UUID;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class ProductEventPublisher {

    private final ApplicationEventPublisher eventPublisher;

    public void publishProductCreated(ProductCreatedEvent event) {
        eventPublisher.publishEvent(event);
        log.info("Published product.created: {}",event.getProductId());
    }

    public void publishProductUpdated(ProductUpdatedEvent event) {
        eventPublisher.publishEvent(event);
        log.info("Published product.updated: {}", event.getProductId());
    }

    public void publishProductDeleted(ProductDeletedEvent event) {
        eventPublisher.publishEvent(event);
        log.info("Published product.deleted: {}", event.getProductId());
    }

    public void publishStockUpdated(StockUpdatedEvent event) {
        eventPublisher.publishEvent(event);
        log.info("Published product.stock.updated: productId={}, delta={}", event.getProductId(), event.getDelta());
    }

    public void publishLowStock(LowStockEvent event) {
        eventPublisher.publishEvent(event);
        log.info("Published product.stock.low: productId={}, currentStock={}", event.getProductId(), event.getCurrentStock());
    }

    public static class ProductCreatedEvent {
        private final Object source;
        private final UUID productId;

        public ProductCreatedEvent(Object source, UUID productId) {
            this.source = source;
            this.productId = productId;
        }

        public Object getSource() { return source; }
        public UUID getProductId() { return productId; }
    }

    public static class ProductUpdatedEvent {
        private final Object source;
        private final UUID productId;

        public ProductUpdatedEvent(Object source, UUID productId) {
            this.source = source;
            this.productId = productId;
        }

        public Object getSource() { return source; }
        public UUID getProductId() { return productId; }
    }

    public static class ProductDeletedEvent {
        private final Object source;
        private final UUID productId;

        public ProductDeletedEvent(Object source, UUID productId) {
            this.source = source;
            this.productId = productId;
        }

        public Object getSource() { return source; }
        public UUID getProductId() { return productId; }
    }

    public static class StockUpdatedEvent {
        private final Object source;
        private final UUID productId;
        private final int delta;

        public StockUpdatedEvent(Object source, UUID productId, int delta) {
            this.source = source;
            this.productId = productId;
            this.delta = delta;
        }

        public Object getSource() { return source; }
        public UUID getProductId() { return productId; }
        public int getDelta() { return delta; }
    }

    public static class LowStockEvent {
        private final Object source;
        private final UUID productId;
        private final int currentStock;
        private final int threshold;

        public LowStockEvent(Object source, UUID productId, int currentStock, int threshold) {
            this.source = source;
            this.productId = productId;
            this.currentStock = currentStock;
            this.threshold = threshold;
        }

        public Object getSource() { return source; }
        public UUID getProductId() { return productId; }
        public int getCurrentStock() { return currentStock; }
        public int getThreshold() { return threshold; }
    }
}
