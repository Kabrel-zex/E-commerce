package com.shopconnect.backend.vendor.mapper;

import com.shopconnect.backend.vendor.domain.Shop;
import com.shopconnect.backend.vendor.dto.ShopResponse;
import com.shopconnect.backend.vendor.dto.ShopSummaryDto;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ShopMapper {
    ShopResponse toResponse(Shop shop);

    ShopSummaryDto toSummary(Shop shop);
}
