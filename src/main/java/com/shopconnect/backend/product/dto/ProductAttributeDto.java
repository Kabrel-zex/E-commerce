package com.shopconnect.backend.product.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProductAttributeDto {
    private String name;
    private String value;
    private String type;
}
