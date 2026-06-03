package com.shopconnect.backend.promotion.mapper;

import com.shopconnect.backend.promotion.domain.Promotion;
import com.shopconnect.backend.promotion.dto.PromotionResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface PromotionMapper {
    PromotionResponse toResponse(Promotion promotion);
}
