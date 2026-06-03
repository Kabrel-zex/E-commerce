package com.shopconnect.backend.user.repository;

import com.shopconnect.backend.user.domain.B2BProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface B2BProfileRepository extends JpaRepository<B2BProfile, UUID> {
    Optional<B2BProfile> findByUserId(UUID userId);
    boolean existsByUserId(UUID userId);
}
