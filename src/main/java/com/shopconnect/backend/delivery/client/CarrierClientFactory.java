package com.shopconnect.backend.delivery.client;

import com.shopconnect.backend.delivery.domain.CarrierType;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class CarrierClientFactory {

    private final DHLClient dhlClient;

    public CarrierClient getClient(CarrierType type) {
        return switch (type) {
            case DHL_EXPRESS -> dhlClient;
            default -> throw new IllegalArgumentException("No client for carrier: " + type);
        };
    }

    public CarrierClient getClient(String carrierCode) {
        CarrierType type = CarrierType.valueOf(carrierCode.toUpperCase().replace(" ", "_"));
        return getClient(type);
    }
}
