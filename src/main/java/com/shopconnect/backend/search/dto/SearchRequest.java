package com.shopconnect.backend.search.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class SearchRequest {
    private String query;
    private UUID categoryId;
    private UUID vendorId;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private List<String> tags;
    private String sortBy;
    @Builder.Default
    private int page = 0;
    @Builder.Default
    private int size = 20;
}
