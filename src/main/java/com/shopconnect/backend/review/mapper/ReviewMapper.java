package com.shopconnect.backend.review.mapper;

import com.shopconnect.backend.review.domain.Review;
import com.shopconnect.backend.review.dto.ReviewResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ReviewMapper {
    ReviewResponse toResponse(Review review);
}
