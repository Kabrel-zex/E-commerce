package com.shopconnect.backend.delivery.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.delivery.domain.ShipmentStatus;
import com.shopconnect.backend.delivery.dto.*;
import com.shopconnect.backend.delivery.service.DeliveryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/delivery")
@RequiredArgsConstructor
public class DeliveryController {

    private final DeliveryService deliveryService;

    @GetMapping("/quotes")
    public ResponseEntity<ApiResponse<List<QuoteDTO>>> getQuotes(
            @RequestParam String fromCountry,
            @RequestParam String toCountry,
            @RequestParam Double weightKg,
            @RequestParam Double orderAmount) {
        QuoteRequestDTO request = new QuoteRequestDTO();
        request.setFromCountry(fromCountry);
        request.setToCountry(toCountry);
        request.setWeightKg(java.math.BigDecimal.valueOf(weightKg));
        request.setOrderAmount(orderAmount);
        return ResponseEntity.ok(ApiResponse.ok(deliveryService.getQuotes(request)));
    }

    @PostMapping("/shipments")
    public ResponseEntity<ApiResponse<ShipmentDTO>> createShipment(
            @RequestParam UUID orderId,
            @RequestBody ShipmentRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(deliveryService.createShipment(orderId, request)));
    }

    @GetMapping("/shipments/order/{orderId}")
    public ResponseEntity<ApiResponse<ShipmentDTO>> getShipmentByOrder(@PathVariable UUID orderId) {
        return ResponseEntity.ok(ApiResponse.ok(deliveryService.getShipmentByOrder(orderId)));
    }

    @GetMapping("/tracking/{trackingNumber}")
    public ResponseEntity<ApiResponse<List<TrackingEventDTO>>> getTracking(
            @PathVariable String trackingNumber) {
        return ResponseEntity.ok(ApiResponse.ok(deliveryService.getTrackingEvents(trackingNumber)));
    }

    @PatchMapping("/shipments/{id}/status")
    public ResponseEntity<ApiResponse<ShipmentDTO>> updateStatus(
            @PathVariable UUID id,
            @RequestParam ShipmentStatus status,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String reason) {
        return ResponseEntity.ok(ApiResponse.ok(deliveryService.updateShipmentStatus(id, status, location, reason)));
    }
}
