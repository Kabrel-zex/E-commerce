package com.shopconnect.backend.search.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class FacetItem {
    private String key;
    private String label;
    private long count;
}
