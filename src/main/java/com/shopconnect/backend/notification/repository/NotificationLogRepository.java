package com.shopconnect.backend.notification.repository;

import com.shopconnect.backend.notification.domain.NotificationLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface NotificationLogRepository extends JpaRepository<NotificationLog, UUID> {
    List<NotificationLog> findByUserIdOrderBySentAtDesc(UUID userId);
    List<NotificationLog> findByStatus(com.shopconnect.backend.notification.domain.NotifStatus status);
}
