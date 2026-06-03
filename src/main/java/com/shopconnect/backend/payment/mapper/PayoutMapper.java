package com.shopconnect.backend.payment.mapper;

import com.shopconnect.backend.payment.domain.Payout;
import com.shopconnect.backend.payment.dto.PayoutResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface PayoutMapper {
    PayoutResponse toResponse(Payout payout);
}
