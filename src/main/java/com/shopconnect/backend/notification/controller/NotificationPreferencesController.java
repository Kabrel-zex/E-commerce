package com.shopconnect.backend.notification.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.notification.domain.NotificationPreferences;
import com.shopconnect.backend.notification.repository.NotificationPreferencesRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notifications/preferences")
@RequiredArgsConstructor
public class NotificationPreferencesController {

    private final NotificationPreferencesRepository preferencesRepository;

    @GetMapping("/{userId}")
    public ResponseEntity<ApiResponse<NotificationPreferences>> getPreferences(@PathVariable UUID userId) {
        return ResponseEntity.ok(ApiResponse.ok(
                preferencesRepository.findByUserId(userId)
                        .orElse(NotificationPreferences.builder().userId(userId).build())));
    }

    @PutMapping("/{userId}")
    public ResponseEntity<ApiResponse<NotificationPreferences>> updatePreferences(
            @PathVariable UUID userId,
            @RequestBody NotificationPreferences prefs) {
        NotificationPreferences existing = preferencesRepository.findByUserId(userId)
                .orElse(NotificationPreferences.builder().userId(userId).build());

        existing.setEmailEnabled(prefs.isEmailEnabled());
        existing.setPushEnabled(prefs.isPushEnabled());
        existing.setOrderUpdates(prefs.isOrderUpdates());
        existing.setPromotions(prefs.isPromotions());
        existing.setSecurityAlerts(prefs.isSecurityAlerts());

        return ResponseEntity.ok(ApiResponse.ok(preferencesRepository.save(existing)));
    }
}
