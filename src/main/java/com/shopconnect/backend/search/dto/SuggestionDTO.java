package com.shopconnect.backend.search.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SuggestionDTO {
    private String type;
    private String id;
    private String name;
    private String slug;
    private String category;
}
