package com.shopconnect.backend.notification.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.notification.dto.NotificationResponse;
import com.shopconnect.backend.notification.dto.UnreadCountResponse;
import com.shopconnect.backend.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasAnyRole('BUYER','VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<PagedResponse<NotificationResponse>>> list(
            @PathVariable UUID userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<NotificationResponse> notifications = notificationService.findByUserId(userId, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(notifications)));
    }

    @PatchMapping("/{id}/read")
    @PreAuthorize("hasAnyRole('BUYER','VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<NotificationResponse>> markAsRead(@PathVariable UUID id) {
        notificationService.markAsRead(id);
        return ResponseEntity.ok(ApiResponse.ok("Marked as read", null));
    }

    @PatchMapping("/user/{userId}/read-all")
    @PreAuthorize("hasAnyRole('BUYER','VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<Void>> markAllAsRead(@PathVariable UUID userId) {
        notificationService.markAllAsRead(userId);
        return ResponseEntity.ok(ApiResponse.ok("All marked as read", null));
    }

    @GetMapping("/user/{userId}/unread-count")
    @PreAuthorize("hasAnyRole('BUYER','VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<UnreadCountResponse>> unreadCount(@PathVariable UUID userId) {
        long count = notificationService.countUnread(userId);
        return ResponseEntity.ok(ApiResponse.ok(UnreadCountResponse.builder().count(count).build()));
    }

    private <T> PagedResponse<T> toPaged(Page<T> page) {
        return PagedResponse.<T>builder()
                .content(page.getContent())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .first(page.isFirst())
                .last(page.isLast())
                .build();
    }
}
