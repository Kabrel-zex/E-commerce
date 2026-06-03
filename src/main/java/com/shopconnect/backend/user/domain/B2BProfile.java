package com.shopconnect.backend.user.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "b2b_profiles", indexes = {
    @Index(name = "idx_b2b_user", columnList = "userId"),
    @Index(name = "idx_b2b_siret", columnList = "siret")
})
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class B2BProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true)
    private UUID userId;

    @Column(nullable = false, length = 200)
    private String companyName;

    @Column(nullable = false, length = 14)
    private String siret;

    @Column(length = 34)
    private String iban;

    @Column(length = 500)
    private String address;

    @Column(length = 100)
    private String city;

    @Column(length = 10)
    private String postalCode;

    @Column(length = 2)
    private String country;

    @Column(nullable = false)
    private boolean verified = false;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
