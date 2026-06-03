package com.shopconnect.backend.product.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.product.domain.ProductStatus;
import com.shopconnect.backend.product.dto.ProductCreateRequest;
import com.shopconnect.backend.product.dto.ProductResponse;
import com.shopconnect.backend.product.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<ProductResponse>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<ProductResponse> products = productService.findAll(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(products)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductResponse>> getById(@PathVariable UUID id) {
        return productService.findById(id)
                .map(p -> ResponseEntity.ok(ApiResponse.ok(p)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<ApiResponse<ProductResponse>> getBySlug(@PathVariable String slug) {
        return productService.findBySlug(slug)
                .map(p -> ResponseEntity.ok(ApiResponse.ok(p)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<ProductResponse>> create(@Valid @RequestBody ProductCreateRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(productService.save(productService.toEntity(request))));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable UUID id) {
        productService.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted", null));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<ProductResponse>> update(
            @PathVariable UUID id,
            @Valid @RequestBody ProductCreateRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(productService.update(id, request)));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<ProductResponse>> updateStatus(
            @PathVariable UUID id,
            @RequestBody java.util.Map<String, String> body) {
        ProductStatus status = ProductStatus.valueOf(body.get("status"));
        return ResponseEntity.ok(ApiResponse.ok(productService.updateStatus(id, status)));
    }

    @GetMapping("/shop/{shopId}")
    public ResponseEntity<ApiResponse<PagedResponse<ProductResponse>>> getByShop(
            @PathVariable UUID shopId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<ProductResponse> products = productService.findByShopId(shopId, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(products)));
    }

    @GetMapping("/shop/{shopId}/count")
    public ResponseEntity<ApiResponse<Long>> countByShop(@PathVariable UUID shopId) {
        return ResponseEntity.ok(ApiResponse.ok(productService.countByShopId(shopId)));
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<ApiResponse<PagedResponse<ProductResponse>>> getByCategory(
            @PathVariable UUID categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<ProductResponse> products = productService.findByCategoryId(categoryId, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(products)));
    }

    @GetMapping("/category/slug/{slug}")
    public ResponseEntity<ApiResponse<PagedResponse<ProductResponse>>> getByCategorySlug(
            @PathVariable String slug,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<ProductResponse> products = productService.findByCategorySlug(slug, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(products)));
    }

    private <T> PagedResponse<T> toPaged(Page<T> page) {
        return PagedResponse.<T>builder()
                .content(page.getContent())
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .first(page.isFirst())
                .last(page.isLast())
                .build();
    }
}
