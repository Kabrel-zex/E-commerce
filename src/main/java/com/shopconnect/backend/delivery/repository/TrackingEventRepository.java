package com.shopconnect.backend.delivery.repository;

import com.shopconnect.backend.delivery.domain.TrackingEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TrackingEventRepository extends JpaRepository<TrackingEvent, UUID> {
    List<TrackingEvent> findByShipmentIdOrderByTimestampDesc(UUID shipmentId);
}
