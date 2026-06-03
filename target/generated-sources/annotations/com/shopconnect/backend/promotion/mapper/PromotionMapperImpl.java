package com.shopconnect.backend.promotion.mapper;

import com.shopconnect.backend.promotion.domain.Promotion;
import com.shopconnect.backend.promotion.dto.PromotionResponse;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T13:09:15+0100",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class PromotionMapperImpl implements PromotionMapper {

    @Override
    public PromotionResponse toResponse(Promotion promotion) {
        if ( promotion == null ) {
            return null;
        }

        PromotionResponse.PromotionResponseBuilder promotionResponse = PromotionResponse.builder();

        promotionResponse.code( promotion.getCode() );
        promotionResponse.createdAt( promotion.getCreatedAt() );
        promotionResponse.description( promotion.getDescription() );
        if ( promotion.getDiscountType() != null ) {
            promotionResponse.discountType( promotion.getDiscountType().name() );
        }
        promotionResponse.discountValue( promotion.getDiscountValue() );
        promotionResponse.endDate( promotion.getEndDate() );
        promotionResponse.id( promotion.getId() );
        promotionResponse.shopId( promotion.getShopId() );
        promotionResponse.startDate( promotion.getStartDate() );
        if ( promotion.getStatus() != null ) {
            promotionResponse.status( promotion.getStatus().name() );
        }
        promotionResponse.usageCount( promotion.getUsageCount() );
        promotionResponse.usageLimit( promotion.getUsageLimit() );

        return promotionResponse.build();
    }
}
