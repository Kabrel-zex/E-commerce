package com.shopconnect.backend.messaging.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "conversation_members",
        uniqueConstraints = @UniqueConstraint(columnNames = {"conversationId", "userId"}),
        indexes = {
                @Index(name = "idx_member_user", columnList = "userId"),
                @Index(name = "idx_member_conv", columnList = "conversationId")
        })
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class ConversationMember {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID conversationId;

    @Column(nullable = false)
    private UUID userId;

    @Column(length = 120)
    private String displayName;

    @Column(length = 255)
    private String avatarUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private MemberRole role;

    @Column(nullable = false)
    private Instant joinedAt;

    private Instant lastReadAt;

    @Column(nullable = false)
    private boolean muted;

    @PrePersist
    void onCreate() {
        if (joinedAt == null) joinedAt = Instant.now();
        if (role == null) role = MemberRole.MEMBER;
    }
}
