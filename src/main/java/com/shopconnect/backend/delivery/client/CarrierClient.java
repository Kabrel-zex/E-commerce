package com.shopconnect.backend.delivery.client;

import com.shopconnect.backend.delivery.dto.ShipmentRequest;
import com.shopconnect.backend.delivery.dto.ShipmentResponse;

import java.util.List;
import java.util.Map;

public interface CarrierClient {
    List<Map<String, Object>> getRates(String from, String to, double weightKg);
    ShipmentResponse createShipment(ShipmentRequest request);
    List<Map<String, Object>> getTrackingInfo(String trackingNumber);
    void cancelShipment(String trackingNumber);
}
