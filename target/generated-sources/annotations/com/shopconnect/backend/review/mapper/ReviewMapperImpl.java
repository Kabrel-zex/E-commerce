package com.shopconnect.backend.review.mapper;

import com.shopconnect.backend.review.domain.Review;
import com.shopconnect.backend.review.dto.ReviewResponse;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T13:09:15+0100",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class ReviewMapperImpl implements ReviewMapper {

    @Override
    public ReviewResponse toResponse(Review review) {
        if ( review == null ) {
            return null;
        }

        ReviewResponse.ReviewResponseBuilder reviewResponse = ReviewResponse.builder();

        reviewResponse.content( review.getContent() );
        reviewResponse.createdAt( review.getCreatedAt() );
        reviewResponse.helpful( review.getHelpful() );
        reviewResponse.id( review.getId() );
        reviewResponse.productId( review.getProductId() );
        reviewResponse.productName( review.getProductName() );
        reviewResponse.rating( review.getRating() );
        reviewResponse.sellerResponse( review.getSellerResponse() );
        if ( review.getStatus() != null ) {
            reviewResponse.status( review.getStatus().name() );
        }
        reviewResponse.title( review.getTitle() );
        reviewResponse.userId( review.getUserId() );
        reviewResponse.userName( review.getUserName() );
        reviewResponse.verified( review.isVerified() );

        return reviewResponse.build();
    }
}
