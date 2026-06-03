package com.shopconnect.backend.vendor.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.common.exception.ResourceNotFoundException;
import com.shopconnect.backend.order.repository.OrderRepository;
import com.shopconnect.backend.product.repository.ProductRepository;
import com.shopconnect.backend.review.mapper.ReviewMapper;
import com.shopconnect.backend.review.repository.ReviewRepository;
import com.shopconnect.backend.vendor.domain.MemberRole;
import com.shopconnect.backend.vendor.domain.ShopMember;
import com.shopconnect.backend.vendor.dto.ShopCreateRequest;
import com.shopconnect.backend.vendor.dto.ShopResponse;
import com.shopconnect.backend.vendor.repository.ShopMemberRepository;
import com.shopconnect.backend.vendor.repository.ShopRepository;
import com.shopconnect.backend.vendor.service.ShopService;
import com.shopconnect.backend.vendor.service.VendorDashboardService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/shops")
@RequiredArgsConstructor
public class ShopController {

    private final ShopService shopService;
    private final ShopMemberRepository shopMemberRepository;
    private final ShopRepository shopRepository;
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final ReviewRepository reviewRepository;
    private final ReviewMapper reviewMapper;
    private final VendorDashboardService vendorDashboardService;

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<ShopResponse>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<ShopResponse> shops = shopService.findAll(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(shops)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ShopResponse>> getById(@PathVariable UUID id) {
        return shopService.findById(id)
                .map(s -> ResponseEntity.ok(ApiResponse.ok(s)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/vendor/{vendorId}")
    public ResponseEntity<ApiResponse<PagedResponse<ShopResponse>>> getByVendor(
            @PathVariable UUID vendorId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<ShopResponse> shops = shopService.findByVendorId(vendorId, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(shops)));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<ShopResponse>> create(@Valid @RequestBody ShopCreateRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(shopService.create(request)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<ShopResponse>> update(@PathVariable UUID id, @Valid @RequestBody ShopCreateRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(shopService.update(id, request)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable UUID id) {
        shopService.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted", null));
    }

    // ── Shop Dashboard ────────────────────────────────────────────────────────

    @GetMapping("/{id}/dashboard")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<ShopResponse>> dashboard(@PathVariable UUID id) {
        return shopService.findById(id)
                .map(s -> ResponseEntity.ok(ApiResponse.ok(s)))
                .orElse(ResponseEntity.notFound().build());
    }

    // ── Shop Analytics ────────────────────────────────────────────────────────

    @GetMapping("/{id}/analytics")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> analytics(
            @PathVariable UUID id,
            @RequestParam(defaultValue = "30d") String period) {
        ShopResponse shop = shopService.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Shop not found"));
        long orderCount = orderRepository.findByShopId(id, Pageable.unpaged()).getTotalElements();
        long productCount = productRepository.findByShopId(id, Pageable.unpaged()).getTotalElements();
        Map<String, Object> data = new HashMap<>();
        data.put("shopId", id);
        data.put("shopName", shop.getName());
        data.put("period", period);
        data.put("revenue", shop.getRevenue());
        data.put("orders", orderCount);
        data.put("products", productCount);
        data.put("rating", shop.getRating());
        data.put("reviewCount", shop.getReviewCount());
        return ResponseEntity.ok(ApiResponse.ok(data));
    }

    // ── Shop Members ──────────────────────────────────────────────────────────

    @GetMapping("/{id}/members")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getMembers(@PathVariable UUID id) {
        List<Map<String, Object>> members = shopMemberRepository.findByShopId(id).stream()
                .map(m -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("id", m.getId());
                    map.put("name", m.getName());
                    map.put("email", m.getEmail());
                    map.put("role", m.getRole().name());
                    map.put("status", m.getStatus().name());
                    map.put("shopId", m.getShopId());
                    map.put("createdAt", m.getCreatedAt() != null ? m.getCreatedAt().toString() : null);
                    return map;
                }).toList();
        return ResponseEntity.ok(ApiResponse.ok(members));
    }

    @PostMapping("/{id}/members")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> addMember(
            @PathVariable UUID id,
            @RequestBody Map<String, String> body) {
        ShopMember member = ShopMember.builder()
                .shopId(id)
                .userId(body.containsKey("userId") ? UUID.fromString(body.get("userId")) : UUID.randomUUID())
                .name(body.getOrDefault("name", ""))
                .email(body.getOrDefault("email", ""))
                .role(MemberRole.valueOf(body.getOrDefault("role", "STAFF")))
                .build();
        ShopMember saved = shopMemberRepository.save(member);
        Map<String, Object> resp = new HashMap<>();
        resp.put("id", saved.getId());
        resp.put("name", saved.getName());
        resp.put("email", saved.getEmail());
        resp.put("role", saved.getRole().name());
        resp.put("shopId", saved.getShopId());
        return ResponseEntity.ok(ApiResponse.ok(resp));
    }

    @PatchMapping("/{shopId}/members/{memberId}")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateMember(
            @PathVariable UUID shopId,
            @PathVariable UUID memberId,
            @RequestBody Map<String, String> body) {
        ShopMember member = shopMemberRepository.findById(memberId)
                .filter(m -> m.getShopId().equals(shopId))
                .orElseThrow(() -> new ResourceNotFoundException("Member not found"));
        if (body.containsKey("role")) member.setRole(MemberRole.valueOf(body.get("role")));
        if (body.containsKey("name")) member.setName(body.get("name"));
        ShopMember saved = shopMemberRepository.save(member);
        Map<String, Object> resp = new HashMap<>();
        resp.put("id", saved.getId());
        resp.put("name", saved.getName());
        resp.put("email", saved.getEmail());
        resp.put("role", saved.getRole().name());
        resp.put("status", saved.getStatus().name());
        return ResponseEntity.ok(ApiResponse.ok(resp));
    }

    @DeleteMapping("/{shopId}/members/{memberId}")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<Void>> removeMember(
            @PathVariable UUID shopId,
            @PathVariable UUID memberId) {
        ShopMember member = shopMemberRepository.findById(memberId)
                .filter(m -> m.getShopId().equals(shopId))
                .orElseThrow(() -> new ResourceNotFoundException("Member not found"));
        shopMemberRepository.delete(member);
        return ResponseEntity.ok(ApiResponse.ok("Removed", null));
    }

    // ── Shop Reviews ──────────────────────────────────────────────────────────

    @GetMapping("/{id}/reviews")
    public ResponseEntity<ApiResponse<PagedResponse<com.shopconnect.backend.review.dto.ReviewResponse>>> getReviews(
            @PathVariable UUID id,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        var products = productRepository.findByShopId(id, Pageable.unpaged()).getContent();
        var allReviews = products.stream()
                .flatMap(p -> reviewRepository.findByProductId(p.getId(), PageRequest.of(page, size)).getContent().stream())
                .map(reviewMapper::toResponse)
                .toList();
        PagedResponse<com.shopconnect.backend.review.dto.ReviewResponse> pagedResp = PagedResponse
                .<com.shopconnect.backend.review.dto.ReviewResponse>builder()
                .content(allReviews)
                .page(page)
                .size(size)
                .totalElements(allReviews.size())
                .totalPages(1)
                .first(true)
                .last(true)
                .build();
        return ResponseEntity.ok(ApiResponse.ok(pagedResp));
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
