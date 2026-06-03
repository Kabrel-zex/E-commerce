package com.shopconnect.backend.inventory.event;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Slf4j
@Component
@RequiredArgsConstructor
public class StockEventPublisher {

    private final ApplicationEventPublisher eventPublisher;

    public void publishStockLow(UUID productId, int currentStock, int threshold) {
        StockLowEvent event = new StockLowEvent(this, productId, currentStock, threshold);
        eventPublisher.publishEvent(event);
        log.info("Stock low event published: productId={}, stock={}", productId, currentStock);
    }

    public void publishStockRestocked(UUID productId, int quantityAdded) {
        StockRestockedEvent event = new StockRestockedEvent(this, productId, quantityAdded);
        eventPublisher.publishEvent(event);
        log.info("Stock restocked event published: productId={}, added={}", productId, quantityAdded);
    }

    public static class StockLowEvent {
        private final Object source;
        private final UUID productId;
        private final int currentStock;
        private final int threshold;

        public StockLowEvent(Object source, UUID productId, int currentStock, int threshold) {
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

    public static class StockRestockedEvent {
        private final Object source;
        private final UUID productId;
        private final int quantityAdded;

        public StockRestockedEvent(Object source, UUID productId, int quantityAdded) {
            this.source = source;
            this.productId = productId;
            this.quantityAdded = quantityAdded;
        }

        public Object getSource() { return source; }
        public UUID getProductId() { return productId; }
        public int getQuantityAdded() { return quantityAdded; }
    }
}
