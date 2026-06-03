package com.shopconnect.backend.notification.service;

import com.shopconnect.backend.notification.domain.DeviceToken;
import com.shopconnect.backend.notification.domain.NotificationPreferences;
import com.shopconnect.backend.notification.repository.DeviceTokenRepository;
import com.shopconnect.backend.notification.repository.NotificationPreferencesRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class FirebasePushService {

    private final DeviceTokenRepository deviceTokenRepository;
    private final NotificationPreferencesRepository preferencesRepository;

    public void sendPush(UUID userId, String title, String body, Map<String, String> data) {
        NotificationPreferences prefs = preferencesRepository.findByUserId(userId)
                .orElse(NotificationPreferences.builder().userId(userId).build());

        if (!prefs.isPushEnabled()) {
            log.info("Push disabled for user {}", userId);
            return;
        }

        List<DeviceToken> tokens = deviceTokenRepository.findByUserIdAndActiveTrue(userId);
        if (tokens.isEmpty()) {
            log.info("No active device tokens for user {}", userId);
            return;
        }

        for (DeviceToken token : tokens) {
            sendToToken(token.getToken(), title, body, data);
        }
    }

    private void sendToToken(String token, String title, String body, Map<String, String> data) {
        log.info("Firebase push stub: sending to token={}, title={}", token.substring(0, 10) + "...", title);
    }

    public void registerDevice(UUID userId, String token, String platform) {
        deviceTokenRepository.findByToken(token).ifPresentOrElse(
                existing -> {
                    existing.setActive(true);
                    existing.setLastUsedAt(java.time.LocalDateTime.now());
                    deviceTokenRepository.save(existing);
                    log.info("Device token updated for user {}", userId);
                },
                () -> {
                    DeviceToken newToken = DeviceToken.builder()
                            .userId(userId)
                            .token(token)
                            .platform(platform)
                            .active(true)
                            .build();
                    deviceTokenRepository.save(newToken);
                    log.info("New device token registered for user {}", userId);
                }
        );
    }

    public void unregisterDevice(String token) {
        deviceTokenRepository.findByToken(token).ifPresent(t -> {
            t.setActive(false);
            deviceTokenRepository.save(t);
            log.info("Device token deactivated");
        });
    }
}
