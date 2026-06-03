package com.shopconnect.backend.search.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class PriceRange {
    private String key;
    private String label;
    private BigDecimal from;
    private BigDecimal to;
    private long count;
}
