package com.shopconnect.backend.vendor.mapper;

import com.shopconnect.backend.vendor.domain.Shop;
import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.dto.ShopSummaryDto;
import com.shopconnect.backend.vendor.dto.VendorResponse;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T13:09:15+0100",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class VendorMapperImpl implements VendorMapper {

    @Autowired
    private ShopMapper shopMapper;

    @Override
    public VendorResponse toResponse(Vendor vendor) {
        if ( vendor == null ) {
            return null;
        }

        VendorResponse.VendorResponseBuilder vendorResponse = VendorResponse.builder();

        vendorResponse.shops( shopListToShopSummaryDtoList( vendor.getShops() ) );
        vendorResponse.active( vendor.isActive() );
        vendorResponse.approved( vendor.isApproved() );
        vendorResponse.banner( vendor.getBanner() );
        vendorResponse.commissionRate( vendor.getCommissionRate() );
        vendorResponse.createdAt( vendor.getCreatedAt() );
        vendorResponse.description( vendor.getDescription() );
        vendorResponse.email( vendor.getEmail() );
        vendorResponse.id( vendor.getId() );
        vendorResponse.kycStatus( vendor.getKycStatus() );
        vendorResponse.logo( vendor.getLogo() );
        vendorResponse.name( vendor.getName() );
        vendorResponse.payoutMethod( vendor.getPayoutMethod() );
        vendorResponse.phone( vendor.getPhone() );
        vendorResponse.productCount( vendor.getProductCount() );
        vendorResponse.rating( vendor.getRating() );
        vendorResponse.reviewCount( vendor.getReviewCount() );
        vendorResponse.shopCount( vendor.getShopCount() );
        vendorResponse.slug( vendor.getSlug() );
        if ( vendor.getStatus() != null ) {
            vendorResponse.status( vendor.getStatus().name() );
        }
        vendorResponse.stripeConnected( vendor.isStripeConnected() );
        vendorResponse.userId( vendor.getUserId() );

        return vendorResponse.build();
    }

    protected List<ShopSummaryDto> shopListToShopSummaryDtoList(List<Shop> list) {
        if ( list == null ) {
            return null;
        }

        List<ShopSummaryDto> list1 = new ArrayList<ShopSummaryDto>( list.size() );
        for ( Shop shop : list ) {
            list1.add( shopMapper.toSummary( shop ) );
        }

        return list1;
    }
}
