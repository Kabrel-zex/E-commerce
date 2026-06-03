package com.shopconnect.backend.delivery.service;

import com.shopconnect.backend.delivery.domain.CarrierType;
import com.shopconnect.backend.delivery.domain.Shipment;
import com.shopconnect.backend.delivery.domain.ShipmentStatus;
import com.shopconnect.backend.delivery.domain.TrackingEvent;
import com.shopconnect.backend.delivery.dto.*;
import com.shopconnect.backend.delivery.repository.ShipmentRepository;
import com.shopconnect.backend.delivery.repository.TrackingEventRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class DeliveryService {

    private final ShipmentRepository shipmentRepository;
    private final TrackingEventRepository trackingRepository;
    private final QuoteService quoteService;

    public List<QuoteDTO> getQuotes(QuoteRequestDTO request) {
        return quoteService.calculateQuotes(request);
    }

    @Transactional
    public ShipmentDTO createShipment(UUID orderId, ShipmentRequest request) {
        CarrierType carrier = parseCarrier(request.getCarrier());
        String trackingNumber = generateTrackingNumber();

        Shipment shipment = Shipment.builder()
                .orderId(orderId)
                .carrier(carrier)
                .trackingNumber(trackingNumber)
                .labelUrl("/labels/" + trackingNumber + ".pdf")
                .status(ShipmentStatus.LABEL_CREATED)
                .fromCity(request.getFrom())
                .toCity(request.getTo())
                .weight(request.getWeight())
                .shippingCost(request.getShippingCost())
                .estimatedDelivery(LocalDate.now().plusDays(3))
                .active(true)
                .build();

        shipmentRepository.save(shipment);

        trackingRepository.save(TrackingEvent.builder()
                .shipmentId(shipment.getId())
                .status(ShipmentStatus.LABEL_CREATED)
                .location(request.getFrom())
                .description("Shipping label created")
                .build());

        log.info("Shipment created: tracking={} order={}", trackingNumber, orderId);
        return toDTO(shipment);
    }

    public List<TrackingEventDTO> getTrackingEvents(String trackingNumber) {
        Shipment shipment = shipmentRepository.findByTrackingNumber(trackingNumber)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Shipment not found: " + trackingNumber));

        return trackingRepository.findByShipmentIdOrderByTimestampDesc(shipment.getId())
                .stream().map(this::toEventDTO).toList();
    }

    public ShipmentDTO getShipmentByOrder(UUID orderId) {
        return shipmentRepository.findByOrderId(orderId)
                .map(this::toDTO)
                .orElseThrow(() -> new IllegalArgumentException(
                        "No shipment for orderId=" + orderId));
    }

    @Transactional
    public ShipmentDTO updateShipmentStatus(UUID id, ShipmentStatus status, String location, String reason) {
        Shipment shipment = shipmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Shipment not found: " + id));

        shipment.setStatus(status);

        if (status == ShipmentStatus.DELIVERED) {
            shipment.setDelivered(true);
            shipment.setActive(false);
        }

        shipmentRepository.save(shipment);

        if (location != null) {
            trackingRepository.save(TrackingEvent.builder()
                    .shipmentId(shipment.getId())
                    .status(status)
                    .location(location)
                    .description(reason != null ? reason : "Status update")
                    .build());
        }

        return toDTO(shipment);
    }

    private ShipmentDTO toDTO(Shipment s) {
        return ShipmentDTO.builder()
                .id(s.getId())
                .orderId(s.getOrderId())
                .carrier(s.getCarrier())
                .trackingNumber(s.getTrackingNumber())
                .labelUrl(s.getLabelUrl())
                .status(s.getStatus())
                .fromCity(s.getFromCity())
                .toCity(s.getToCity())
                .weight(s.getWeight())
                .shippingCost(s.getShippingCost())
                .estimatedDelivery(s.getEstimatedDelivery())
                .createdAt(s.getCreatedAt())
                .build();
    }

    private TrackingEventDTO toEventDTO(TrackingEvent e) {
        return TrackingEventDTO.builder()
                .id(e.getId())
                .shipmentId(e.getShipmentId())
                .status(e.getStatus())
                .location(e.getLocation())
                .description(e.getDescription())
                .timestamp(e.getTimestamp())
                .build();
    }

    private CarrierType parseCarrier(String carrier) {
        if (carrier == null) return CarrierType.DHL_EXPRESS;
        try {
            return CarrierType.valueOf(carrier.toUpperCase());
        } catch (IllegalArgumentException e) {
            return CarrierType.DHL_EXPRESS;
        }
    }

    private String generateTrackingNumber() {
        return "SC" + System.currentTimeMillis() + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
