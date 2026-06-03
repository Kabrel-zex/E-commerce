package com.shopconnect.backend.order.mapper;

import com.shopconnect.backend.order.domain.OrderItem;
import com.shopconnect.backend.order.dto.OrderItemResponse;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T13:09:15+0100",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class OrderItemMapperImpl implements OrderItemMapper {

    @Override
    public OrderItemResponse toResponse(OrderItem item) {
        if ( item == null ) {
            return null;
        }

        OrderItemResponse.OrderItemResponseBuilder orderItemResponse = OrderItemResponse.builder();

        orderItemResponse.variantLabel( item.getVariantName() );
        orderItemResponse.id( item.getId() );
        orderItemResponse.productId( item.getProductId() );
        orderItemResponse.productImage( item.getProductImage() );
        orderItemResponse.productName( item.getProductName() );
        orderItemResponse.quantity( item.getQuantity() );
        orderItemResponse.totalPrice( item.getTotalPrice() );
        orderItemResponse.unitPrice( item.getUnitPrice() );
        orderItemResponse.variantName( item.getVariantName() );

        return orderItemResponse.build();
    }
}
