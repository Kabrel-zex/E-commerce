package com.shopconnect.backend.messaging.repository;

import com.shopconnect.backend.messaging.domain.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MessageRepository extends JpaRepository<Message, UUID> {
    List<Message> findByConversationIdOrderByTimestampAsc(UUID conversationId);
    List<Message> findByConversationIdAndReadFalse(UUID conversationId);
}
