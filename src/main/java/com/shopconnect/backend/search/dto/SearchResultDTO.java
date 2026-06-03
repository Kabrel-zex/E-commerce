package com.shopconnect.backend.search.dto;

import com.shopconnect.backend.product.dto.ProductResponse;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class SearchResultDTO {
    private String query;
    private List<ProductResponse> hits;
    private long total;
    private int page;
    private int size;
    private int totalPages;
    private FacetsDTO facets;
}
