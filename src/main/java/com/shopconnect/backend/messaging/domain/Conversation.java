package com.shopconnect.backend.messaging.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "conversations", indexes = {
    @Index(name = "idx_conv_participant1", columnList = "participant1Id"),
    @Index(name = "idx_conv_participant2", columnList = "participant2Id")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class Conversation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private ConversationType type;

    @Column(length = 120)
    private String name;

    @Column(length = 500)
    private String description;

    private UUID participant1Id;

    private UUID participant2Id;

    @Builder.Default
    private boolean active = true;

    private LocalDateTime lastMessageAt;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
