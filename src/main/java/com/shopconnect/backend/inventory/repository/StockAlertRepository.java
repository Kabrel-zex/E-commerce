package com.shopconnect.backend.inventory.repository;

import com.shopconnect.backend.inventory.domain.StockAlert;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface StockAlertRepository extends JpaRepository<StockAlert, UUID> {
    List<StockAlert> findByProductId(UUID productId);
    List<StockAlert> findByResolvedFalse();
}
