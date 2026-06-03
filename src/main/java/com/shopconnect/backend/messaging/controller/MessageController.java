package com.shopconnect.backend.messaging.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.messaging.domain.Message;
import com.shopconnect.backend.messaging.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/messaging/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageRepository messageRepository;

    @GetMapping("/conversation/{conversationId}")
    public ResponseEntity<ApiResponse<List<Message>>> getMessages(@PathVariable UUID conversationId) {
        return ResponseEntity.ok(ApiResponse.ok(
                messageRepository.findByConversationIdOrderByTimestampAsc(conversationId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Message>> sendMessage(
            @RequestParam UUID conversationId,
            @RequestParam UUID senderId,
            @RequestParam String content) {
        Message message = Message.builder()
                .conversationId(conversationId)
                .senderId(senderId)
                .content(content)
                .read(false)
                .build();
        return ResponseEntity.ok(ApiResponse.ok(messageRepository.save(message)));
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<ApiResponse<Message>> markAsRead(@PathVariable UUID id) {
        Message message = messageRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Message not found"));
        message.setRead(true);
        return ResponseEntity.ok(ApiResponse.ok(messageRepository.save(message)));
    }
}
