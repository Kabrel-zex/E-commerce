package com.shopconnect.backend.product.dto;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class ProductImageDto {
    private UUID id;
    private String url;
    private String alt;
    private int position;
}
