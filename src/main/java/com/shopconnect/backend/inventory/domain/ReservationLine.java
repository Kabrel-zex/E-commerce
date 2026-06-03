package com.shopconnect.backend.inventory.domain;

import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "reservation_lines",
       indexes = @Index(name = "idx_res_lines_reservation_id", columnList = "reservation_id"))
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class ReservationLine {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(updatable = false, nullable = false)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reservation_id", nullable = false)
    private StockReservation reservation;

    @Column(nullable = false)
    private UUID productId;

    @Column
    private UUID variantId;

    @Column(nullable = false)
    private int quantity;

    @Column(nullable = false)
    private UUID stockItemId;
}
