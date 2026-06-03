package com.shopconnect.backend.media.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "media_variants", indexes = {
    @Index(name = "idx_mv_media", columnList = "mediaId"),
    @Index(name = "idx_mv_type", columnList = "variantType")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class MediaVariant {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID mediaId;

    @Column(nullable = false)
    private String variantType;

    @Column(nullable = false)
    private String key;

    @Column(nullable = false)
    private String url;

    private Integer width;
    private Integer height;
    private Long size;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
