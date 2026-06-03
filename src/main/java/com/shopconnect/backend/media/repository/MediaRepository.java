package com.shopconnect.backend.media.repository;

import com.shopconnect.backend.media.domain.MediaFile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface MediaRepository extends JpaRepository<MediaFile, UUID> {
}
