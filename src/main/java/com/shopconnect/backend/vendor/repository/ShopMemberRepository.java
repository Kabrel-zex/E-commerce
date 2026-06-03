package com.shopconnect.backend.vendor.repository;

import com.shopconnect.backend.vendor.domain.ShopMember;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ShopMemberRepository extends JpaRepository<ShopMember, UUID> {
    List<ShopMember> findByShopId(UUID shopId);
    boolean existsByShopIdAndUserId(UUID shopId, UUID userId);
}
