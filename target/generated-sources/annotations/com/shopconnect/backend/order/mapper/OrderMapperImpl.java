package com.shopconnect.backend.order.mapper;

import com.shopconnect.backend.order.domain.Order;
import com.shopconnect.backend.order.domain.OrderItem;
import com.shopconnect.backend.order.dto.OrderItemResponse;
import com.shopconnect.backend.order.dto.OrderResponse;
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
public class OrderMapperImpl implements OrderMapper {

    @Autowired
    private OrderItemMapper orderItemMapper;

    @Override
    public OrderResponse toResponse(Order order) {
        if ( order == null ) {
            return null;
        }

        OrderResponse.OrderResponseBuilder orderResponse = OrderResponse.builder();

        orderResponse.subtotal( order.getSubtotalAmount() );
        orderResponse.shipping( order.getShippingAmount() );
        orderResponse.total( order.getTotalAmount() );
        orderResponse.paid( order.isPaid() );
        orderResponse.buyerId( order.getBuyerId() );
        orderResponse.carrier( order.getCarrier() );
        orderResponse.createdAt( order.getCreatedAt() );
        orderResponse.currency( order.getCurrency() );
        orderResponse.deliveredAt( order.getDeliveredAt() );
        orderResponse.id( order.getId() );
        orderResponse.items( orderItemListToOrderItemResponseList( order.getItems() ) );
        orderResponse.notes( order.getNotes() );
        orderResponse.orderNumber( order.getOrderNumber() );
        if ( order.getPaymentMethod() != null ) {
            orderResponse.paymentMethod( order.getPaymentMethod().name() );
        }
        if ( order.getPaymentStatus() != null ) {
            orderResponse.paymentStatus( order.getPaymentStatus().name() );
        }
        orderResponse.shippedAt( order.getShippedAt() );
        orderResponse.shopId( order.getShopId() );
        if ( order.getStatus() != null ) {
            orderResponse.status( order.getStatus().name() );
        }
        orderResponse.trackingNumber( order.getTrackingNumber() );
        orderResponse.updatedAt( order.getUpdatedAt() );
        orderResponse.vendorId( order.getVendorId() );

        return orderResponse.build();
    }

    protected List<OrderItemResponse> orderItemListToOrderItemResponseList(List<OrderItem> list) {
        if ( list == null ) {
            return null;
        }

        List<OrderItemResponse> list1 = new ArrayList<OrderItemResponse>( list.size() );
        for ( OrderItem orderItem : list ) {
            list1.add( orderItemMapper.toResponse( orderItem ) );
        }

        return list1;
    }
}
