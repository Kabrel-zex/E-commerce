package com.shopconnect.backend.review.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.review.domain.Review;
import com.shopconnect.backend.review.dto.ReviewResponse;
import com.shopconnect.backend.review.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<ReviewResponse>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<ReviewResponse> reviews = reviewService.findAll(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(reviews)));
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<ApiResponse<PagedResponse<ReviewResponse>>> getByProduct(
            @PathVariable UUID productId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<ReviewResponse> reviews = reviewService.findByProductId(productId, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(reviews)));
    }

    @PostMapping
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ApiResponse<ReviewResponse>> create(@RequestBody Review review) {
        return ResponseEntity.ok(ApiResponse.ok(reviewService.save(review)));
    }

    private <T> PagedResponse<T> toPaged(Page<T> page) {
        return PagedResponse.<T>builder()
                .content(page.getContent())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .first(page.isFirst())
                .last(page.isLast())
                .build();
    }
}
