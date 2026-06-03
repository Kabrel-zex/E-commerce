package com.shopconnect.backend.inventory.repository;

import com.shopconnect.backend.inventory.domain.StockReservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface StockReservationRepository extends JpaRepository<StockReservation, UUID> {
    List<StockReservation> findByProductIdAndActiveTrue(UUID productId);
    List<StockReservation> findByOrderId(UUID orderId);
    List<StockReservation> findByExpiresAtBeforeAndActiveTrue(LocalDateTime now);
}
