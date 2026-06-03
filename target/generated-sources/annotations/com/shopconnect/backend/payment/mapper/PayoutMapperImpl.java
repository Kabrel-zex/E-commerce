package com.shopconnect.backend.payment.mapper;

import com.shopconnect.backend.payment.domain.Payout;
import com.shopconnect.backend.payment.dto.PayoutResponse;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T13:09:15+0100",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class PayoutMapperImpl implements PayoutMapper {

    @Override
    public PayoutResponse toResponse(Payout payout) {
        if ( payout == null ) {
            return null;
        }

        PayoutResponse.PayoutResponseBuilder payoutResponse = PayoutResponse.builder();

        payoutResponse.amount( payout.getAmount() );
        payoutResponse.completedAt( payout.getCompletedAt() );
        payoutResponse.createdAt( payout.getCreatedAt() );
        payoutResponse.currency( payout.getCurrency() );
        payoutResponse.id( payout.getId() );
        payoutResponse.method( payout.getMethod() );
        payoutResponse.reference( payout.getReference() );
        payoutResponse.shopId( payout.getShopId() );
        if ( payout.getStatus() != null ) {
            payoutResponse.status( payout.getStatus().name() );
        }
        payoutResponse.vendorId( payout.getVendorId() );

        return payoutResponse.build();
    }
}
