package com.shopconnect.backend.order.repository;

import com.shopconnect.backend.order.domain.Order;
import com.shopconnect.backend.order.domain.OrderStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface OrderRepository extends JpaRepository<Order, UUID> {
    Optional<Order> findByOrderNumber(String orderNumber);
    Page<Order> findByBuyerId(UUID buyerId, Pageable pageable);
    Page<Order> findByVendorId(UUID vendorId, Pageable pageable);
    Page<Order> findByShopId(UUID shopId, Pageable pageable);
    long countByVendorId(UUID vendorId);
    long countByVendorIdAndStatus(UUID vendorId, OrderStatus status);
    List<Order> findTop5ByVendorIdOrderByCreatedAtDesc(UUID vendorId);
}
