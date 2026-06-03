package com.shopconnect.backend.inventory.mapper;

import com.shopconnect.backend.inventory.domain.InventoryItem;
import com.shopconnect.backend.inventory.dto.InventoryItemResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface InventoryItemMapper {
    @Mapping(expression = "java(item.getQuantity() <= item.getLowStockThreshold())", target = "lowStockAlert")
    InventoryItemResponse toResponse(InventoryItem item);
}
