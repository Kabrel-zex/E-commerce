package com.shopconnect.backend.product.dto;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class CategoryDto {
    private UUID id;
    private String name;
    private String slug;
    private String description;
    private String image;
    private UUID parentId;
    private int level;
    private int productCount;
}
