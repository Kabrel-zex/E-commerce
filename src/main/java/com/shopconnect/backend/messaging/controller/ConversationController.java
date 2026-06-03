package com.shopconnect.backend.messaging.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.messaging.domain.Conversation;
import com.shopconnect.backend.messaging.domain.ConversationType;
import com.shopconnect.backend.messaging.repository.ConversationRepository;
import com.shopconnect.backend.user.domain.User;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/messaging/conversations")
@RequiredArgsConstructor
public class ConversationController {

    private final ConversationRepository conversationRepository;

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<List<Conversation>>> getMyConversations(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(ApiResponse.ok(
                conversationRepository.findByParticipant1IdOrParticipant2Id(user.getId(), user.getId())));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Conversation>>> getUserConversations(@PathVariable UUID userId) {
        return ResponseEntity.ok(ApiResponse.ok(
                conversationRepository.findByParticipant1IdOrParticipant2Id(userId, userId)));
    }

    @GetMapping("/channels")
    public ResponseEntity<ApiResponse<List<Conversation>>> getPublicChannels() {
        return ResponseEntity.ok(ApiResponse.ok(
                conversationRepository.findByType(ConversationType.PUBLIC_CHANNEL)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Conversation>> createConversation(
            @RequestParam UUID participant1Id,
            @RequestParam UUID participant2Id) {
        Conversation conv = conversationRepository
                .findByParticipant1IdAndParticipant2Id(participant1Id, participant2Id)
                .orElseGet(() -> {
                    Conversation newConv = Conversation.builder()
                            .participant1Id(participant1Id)
                            .participant2Id(participant2Id)
                            .type(ConversationType.DIRECT_MESSAGE)
                            .build();
                    return conversationRepository.save(newConv);
                });
        return ResponseEntity.ok(ApiResponse.ok(conv));
    }
}
