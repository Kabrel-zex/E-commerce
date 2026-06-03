package com.shopconnect.backend.search.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.search.dto.*;
import com.shopconnect.backend.search.service.SearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/search")
@RequiredArgsConstructor
public class SearchController {

    private final SearchService searchService;

    @GetMapping
    public ResponseEntity<ApiResponse<SearchResultDTO>> search(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) UUID categoryId,
            @RequestParam(required = false) UUID vendorId,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) String sortBy,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        SearchRequest request = SearchRequest.builder()
                .query(q)
                .categoryId(categoryId)
                .vendorId(vendorId)
                .minPrice(minPrice)
                .maxPrice(maxPrice)
                .sortBy(sortBy)
                .page(page)
                .size(size)
                .build();

        return ResponseEntity.ok(ApiResponse.ok(searchService.search(request)));
    }

    @GetMapping("/suggest")
    public ResponseEntity<ApiResponse<List<SuggestionDTO>>> suggest(@RequestParam String q) {
        return ResponseEntity.ok(ApiResponse.ok(searchService.suggest(q)));
    }

    @GetMapping("/trending")
    public ResponseEntity<ApiResponse<List<String>>> trending() {
        return ResponseEntity.ok(ApiResponse.ok(searchService.getTrendingSearches()));
    }

    @GetMapping("/facets")
    public ResponseEntity<ApiResponse<FacetsDTO>> facets(
            @RequestParam(required = false) String q) {
        return ResponseEntity.ok(ApiResponse.ok(searchService.getFacets(q)));
    }
}
