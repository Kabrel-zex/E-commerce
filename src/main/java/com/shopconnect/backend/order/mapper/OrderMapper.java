package com.shopconnect.backend.order.mapper;

import com.shopconnect.backend.order.domain.Order;
import com.shopconnect.backend.order.dto.OrderResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring", uses = {OrderItemMapper.class})
public interface OrderMapper {

    @Mapping(source = "subtotalAmount", target = "subtotal")
    @Mapping(source = "shippingAmount", target = "shipping")
    @Mapping(source = "totalAmount", target = "total")
    @Mapping(source = "paid", target = "paid")
    @Mapping(target = "vendorName", ignore = true)
    @Mapping(target = "tax", ignore = true)
    @Mapping(target = "discount", ignore = true)
    @Mapping(target = "estimatedDelivery", ignore = true)
    @Mapping(target = "shippingAddress", ignore = true)
    @Mapping(target = "billingAddress", ignore = true)
    OrderResponse toResponse(Order order);
}
