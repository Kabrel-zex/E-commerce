package com.shopconnect.backend.messaging.repository;

import com.shopconnect.backend.messaging.domain.Conversation;
import com.shopconnect.backend.messaging.domain.ConversationType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ConversationRepository extends JpaRepository<Conversation, UUID> {
    Optional<Conversation> findByParticipant1IdAndParticipant2Id(UUID p1, UUID p2);
    List<Conversation> findByParticipant1IdOrParticipant2Id(UUID p1, UUID p2);
    List<Conversation> findByType(ConversationType type);
}
