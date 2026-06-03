package com.shopconnect.backend.promotion.repository;

import com.shopconnect.backend.promotion.domain.Promotion;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface PromotionRepository extends JpaRepository<Promotion, UUID> {
    Page<Promotion> findByShopId(UUID shopId, Pageable pageable);
    Optional<Promotion> findByCode(String code);
}
