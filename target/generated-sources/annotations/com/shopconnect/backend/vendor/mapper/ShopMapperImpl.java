package com.shopconnect.backend.vendor.mapper;

import com.shopconnect.backend.vendor.domain.Shop;
import com.shopconnect.backend.vendor.dto.ShopResponse;
import com.shopconnect.backend.vendor.dto.ShopSummaryDto;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T13:09:15+0100",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class ShopMapperImpl implements ShopMapper {

    @Override
    public ShopResponse toResponse(Shop shop) {
        if ( shop == null ) {
            return null;
        }

        ShopResponse.ShopResponseBuilder shopResponse = ShopResponse.builder();

        shopResponse.banner( shop.getBanner() );
        shopResponse.createdAt( shop.getCreatedAt() );
        shopResponse.description( shop.getDescription() );
        shopResponse.domain( shop.getDomain() );
        shopResponse.email( shop.getEmail() );
        shopResponse.id( shop.getId() );
        shopResponse.logo( shop.getLogo() );
        shopResponse.name( shop.getName() );
        shopResponse.orderCount( shop.getOrderCount() );
        shopResponse.phone( shop.getPhone() );
        shopResponse.productCount( shop.getProductCount() );
        shopResponse.rating( shop.getRating() );
        shopResponse.revenue( shop.getRevenue() );
        shopResponse.reviewCount( shop.getReviewCount() );
        shopResponse.slug( shop.getSlug() );
        if ( shop.getStatus() != null ) {
            shopResponse.status( shop.getStatus().name() );
        }
        shopResponse.themeAccentColor( shop.getThemeAccentColor() );
        shopResponse.themeLayout( shop.getThemeLayout() );
        shopResponse.themePrimaryColor( shop.getThemePrimaryColor() );
        shopResponse.updatedAt( shop.getUpdatedAt() );

        return shopResponse.build();
    }

    @Override
    public ShopSummaryDto toSummary(Shop shop) {
        if ( shop == null ) {
            return null;
        }

        ShopSummaryDto.ShopSummaryDtoBuilder shopSummaryDto = ShopSummaryDto.builder();

        shopSummaryDto.id( shop.getId() );
        shopSummaryDto.logo( shop.getLogo() );
        shopSummaryDto.name( shop.getName() );
        shopSummaryDto.productCount( shop.getProductCount() );
        shopSummaryDto.revenue( shop.getRevenue() );
        shopSummaryDto.slug( shop.getSlug() );
        if ( shop.getStatus() != null ) {
            shopSummaryDto.status( shop.getStatus().name() );
        }

        return shopSummaryDto.build();
    }
}
