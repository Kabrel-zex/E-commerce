package com.shopconnect.backend.search.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class FacetsDTO {
    private List<FacetItem> categories;
    private List<FacetItem> vendors;
    private List<FacetItem> tags;
    private List<PriceRange> priceRanges;
}
