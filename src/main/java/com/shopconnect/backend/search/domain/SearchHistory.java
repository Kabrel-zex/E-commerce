package com.shopconnect.backend.search.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "search_history", indexes = {
    @Index(name = "idx_search_history_query", columnList = "query"),
    @Index(name = "idx_search_history_count", columnList = "searchCount")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class SearchHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true, length = 500)
    private String query;

    @Column(nullable = false)
    @Builder.Default
    private int searchCount = 1;

    private LocalDateTime lastSearchedAt;

    @PrePersist
    @PreUpdate
    protected void onSave() {
        lastSearchedAt = LocalDateTime.now();
    }
}
