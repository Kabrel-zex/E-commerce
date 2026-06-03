package com.shopconnect.backend.search.service;

import com.shopconnect.backend.product.domain.Product;
import com.shopconnect.backend.product.domain.ProductStatus;
import com.shopconnect.backend.product.dto.ProductResponse;
import com.shopconnect.backend.product.repository.CategoryRepository;
import com.shopconnect.backend.product.repository.ProductRepository;
import com.shopconnect.backend.product.service.ProductService;
import com.shopconnect.backend.search.domain.SearchHistory;
import com.shopconnect.backend.search.dto.*;
import com.shopconnect.backend.search.repository.SearchHistoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class SearchService {

    private static final int TOP_TRENDING = 10;

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final SearchHistoryRepository searchHistoryRepository;
    private final ProductService productService;

    // ── Public API ──────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public SearchResultDTO search(SearchRequest request) {
        String q = blankToNull(request.getQuery());
        int page = Math.max(0, request.getPage());
        int size = request.getSize() > 0 ? request.getSize() : 20;

        Pageable pageable = buildPageable(page, size, request.getSortBy());

        Page<Product> productPage = productRepository.search(
                q,
                request.getCategoryId(),
                request.getVendorId(),
                request.getMinPrice(),
                request.getMaxPrice(),
                ProductStatus.ACTIVE,
                pageable
        );

        List<ProductResponse> hits = productPage.getContent().stream()
                .map(productService::toResponse)
                .collect(Collectors.toList());

        FacetsDTO facets = buildFacets(q);

        if (q != null) {
            recordSearch(q);
        }

        return SearchResultDTO.builder()
                .query(request.getQuery())
                .hits(hits)
                .total(productPage.getTotalElements())
                .page(page)
                .size(size)
                .totalPages(productPage.getTotalPages())
                .facets(facets)
                .build();
    }

    @Transactional(readOnly = true)
    public List<SuggestionDTO> suggest(String query) {
        if (query == null || query.isBlank()) return List.of();

        List<SuggestionDTO> suggestions = new ArrayList<>();

        productRepository.findByTitleContainingIgnoreCase(query, PageRequest.of(0, 5))
                .getContent()
                .forEach(p -> suggestions.add(SuggestionDTO.builder()
                        .type("product")
                        .id(p.getId().toString())
                        .name(p.getTitle())
                        .slug(p.getSlug())
                        .build()));

        categoryRepository.findAll().stream()
                .filter(c -> c.getName().toLowerCase().contains(query.toLowerCase()))
                .limit(3)
                .forEach(c -> suggestions.add(SuggestionDTO.builder()
                        .type("category")
                        .id(c.getId().toString())
                        .name(c.getName())
                        .slug(c.getSlug())
                        .build()));

        return suggestions;
    }

    @Transactional(readOnly = true)
    public List<String> getTrendingSearches() {
        return searchHistoryRepository.findTopSearchesByCountDesc(PageRequest.of(0, TOP_TRENDING));
    }

    @Transactional(readOnly = true)
    public FacetsDTO getFacets(String query) {
        return buildFacets(blankToNull(query));
    }

    // ── Private helpers ─────────────────────────────────────────────────────

    private FacetsDTO buildFacets(String q) {
        List<FacetItem> categories = productRepository.countByCategory(q, ProductStatus.ACTIVE)
                .stream()
                .map(row -> {
                    UUID catId = (UUID) row[0];
                    long count = ((Number) row[1]).longValue();
                    String label = categoryRepository.findById(catId)
                            .map(c -> c.getName()).orElse(catId.toString());
                    return FacetItem.builder()
                            .key(catId.toString())
                            .label(label)
                            .count(count)
                            .build();
                })
                .collect(Collectors.toList());

        List<FacetItem> vendors = productRepository.countByVendor(q, ProductStatus.ACTIVE)
                .stream()
                .map(row -> FacetItem.builder()
                        .key(row[0].toString())
                        .label(row[0].toString())
                        .count(((Number) row[1]).longValue())
                        .build())
                .collect(Collectors.toList());

        List<PriceRange> priceRanges = buildPriceRangeFacets();

        return FacetsDTO.builder()
                .categories(categories)
                .vendors(vendors)
                .tags(List.of())
                .priceRanges(priceRanges)
                .build();
    }

    private List<PriceRange> buildPriceRangeFacets() {
        long[][] brackets = {{0, 5000}, {5000, 25000}, {25000, 100000}, {100000, 500000}, {500000, Integer.MAX_VALUE}};
        List<PriceRange> ranges = new ArrayList<>();
        for (long[] b : brackets) {
            BigDecimal from = BigDecimal.valueOf(b[0]);
            BigDecimal to = b[1] == Integer.MAX_VALUE ? null : BigDecimal.valueOf(b[1]);
            String label = to == null
                    ? b[0] / 1000 + "K+ XOF"
                    : b[0] / 1000 + "K – " + b[1] / 1000 + "K XOF";
            long count = productRepository.search(null, null, null, from, to, ProductStatus.ACTIVE, Pageable.unpaged()).getTotalElements();
            ranges.add(PriceRange.builder()
                    .key(from.toPlainString())
                    .label(label)
                    .from(from)
                    .to(to)
                    .count(count)
                    .build());
        }
        return ranges;
    }

    @Async
    void recordSearch(String query) {
        try {
            String normalized = query.toLowerCase().trim();
            int updated = searchHistoryRepository.incrementSearchCount(normalized);
            if (updated == 0) {
                searchHistoryRepository.save(SearchHistory.builder()
                        .query(normalized)
                        .searchCount(1)
                        .build());
            }
        } catch (Exception e) {
            log.warn("recordSearch failed for '{}': {}", query, e.getMessage());
        }
    }

    private Pageable buildPageable(int page, int size, String sortBy) {
        if (sortBy == null) return PageRequest.of(page, size);
        return switch (sortBy) {
            case "PRICE_ASC"  -> PageRequest.of(page, size, Sort.by("price").ascending());
            case "PRICE_DESC" -> PageRequest.of(page, size, Sort.by("price").descending());
            case "NEWEST"     -> PageRequest.of(page, size, Sort.by("createdAt").descending());
            default           -> PageRequest.of(page, size);
        };
    }

    private String blankToNull(String s) {
        return (s == null || s.isBlank()) ? null : s;
    }
}
