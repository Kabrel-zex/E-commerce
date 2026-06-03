package com.shopconnect.backend.media.storage;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
public class StorageFactory {

    private final List<StorageStrategy> strategies;
    private final String storageType;

    public StorageFactory(
            List<StorageStrategy> strategies,
            @Value("${shopconnect.storage.type:vercel-blob}") String storageType) {
        this.strategies = strategies;
        this.storageType = storageType;
    }

    public StorageStrategy getStorageStrategy() {
        return strategies.stream()
                .filter(s -> s.getName().equalsIgnoreCase(storageType))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException(
                        "No storage strategy found for type: " + storageType));
    }
}
