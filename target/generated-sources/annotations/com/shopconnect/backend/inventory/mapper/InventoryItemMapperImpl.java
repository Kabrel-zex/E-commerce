package com.shopconnect.backend.inventory.mapper;

import com.shopconnect.backend.inventory.domain.InventoryItem;
import com.shopconnect.backend.inventory.dto.InventoryItemResponse;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T13:09:15+0100",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class InventoryItemMapperImpl implements InventoryItemMapper {

    @Override
    public InventoryItemResponse toResponse(InventoryItem item) {
        if ( item == null ) {
            return null;
        }

        InventoryItemResponse.InventoryItemResponseBuilder inventoryItemResponse = InventoryItemResponse.builder();

        inventoryItemResponse.id( item.getId() );
        inventoryItemResponse.lowStockThreshold( item.getLowStockThreshold() );
        inventoryItemResponse.productId( item.getProductId() );
        inventoryItemResponse.productName( item.getProductName() );
        inventoryItemResponse.quantity( item.getQuantity() );
        inventoryItemResponse.shopId( item.getShopId() );
        inventoryItemResponse.sku( item.getSku() );
        inventoryItemResponse.updatedAt( item.getUpdatedAt() );

        inventoryItemResponse.lowStockAlert( item.getQuantity() <= item.getLowStockThreshold() );

        return inventoryItemResponse.build();
    }
}
