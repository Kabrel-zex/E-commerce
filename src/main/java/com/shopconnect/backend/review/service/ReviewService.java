package com.shopconnect.backend.review.service;

import com.shopconnect.backend.review.domain.Review;
import com.shopconnect.backend.review.dto.ReviewResponse;
import com.shopconnect.backend.review.mapper.ReviewMapper;
import com.shopconnect.backend.review.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final ReviewMapper reviewMapper;

    @Transactional(readOnly = true)
    public Page<ReviewResponse> findAll(Pageable pageable) {
        return reviewRepository.findAll(pageable).map(reviewMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<ReviewResponse> findByProductId(UUID productId, Pageable pageable) {
        return reviewRepository.findByProductId(productId, pageable).map(reviewMapper::toResponse);
    }

    @Transactional
    public ReviewResponse save(Review review) {
        return reviewMapper.toResponse(reviewRepository.save(review));
    }

    @Transactional
    public void deleteById(UUID id) {
        reviewRepository.deleteById(id);
    }
}
