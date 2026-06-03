package com.shopconnect.backend.order.mapper;

import com.shopconnect.backend.order.domain.OrderItem;
import com.shopconnect.backend.order.dto.OrderItemResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface OrderItemMapper {

    @Mapping(source = "variantName", target = "variantLabel")
    @Mapping(target = "sku", ignore = true)
    OrderItemResponse toResponse(OrderItem item);
}
