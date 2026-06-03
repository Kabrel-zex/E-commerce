package com.shopconnect.backend.delivery.dto;

import com.shopconnect.backend.delivery.domain.ShipmentStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class TrackingEventDTO {
    private UUID id;
    private UUID shipmentId;
    private ShipmentStatus status;
    private String location;
    private String description;
    private LocalDateTime timestamp;
}
