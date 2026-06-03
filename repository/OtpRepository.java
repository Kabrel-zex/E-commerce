package com.shopconnect.backend.auth.repository;

import com.shopconnect.backend.auth.domain.OtpCode;
import com.shopconnect.backend.auth.domain.OtpType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

public interface OtpRepository extends JpaRepository<OtpCode, UUID> {

    Optional<OtpCode> findByEmailAndTypeAndIsUsedFalse(String email, OtpType type);

    @Modifying
    @Transactional
    void deleteByEmailAndType(String email, OtpType type);
}
