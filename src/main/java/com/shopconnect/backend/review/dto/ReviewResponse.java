package com.shopconnect.backend.review.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class ReviewResponse {
    private UUID id;
    private UUID productId;
    private String productName;
    private UUID userId;
    private String userName;
    private int rating;
    private String title;
    private String content;
    private boolean verified;
    private int helpful;
    private String status;
    private String sellerResponse;
    private LocalDateTime createdAt;
}
