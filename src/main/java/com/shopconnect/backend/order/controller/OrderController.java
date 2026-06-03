package com.shopconnect.backend.order.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.order.dto.OrderCreateRequest;
import com.shopconnect.backend.order.dto.OrderResponse;
import com.shopconnect.backend.order.service.OrderCreationService;
import com.shopconnect.backend.order.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final OrderCreationService orderCreationService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<PagedResponse<OrderResponse>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<OrderResponse> orders = orderService.findAll(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(orders)));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('BUYER','VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<OrderResponse>> getById(@PathVariable UUID id) {
        return orderService.findById(id)
                .map(o -> ResponseEntity.ok(ApiResponse.ok(o)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ApiResponse<OrderResponse>> create(@Valid @RequestBody OrderCreateRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(orderCreationService.create(request)));
    }

    @GetMapping("/buyer/{buyerId}")
    @PreAuthorize("hasAnyRole('BUYER','ADMIN')")
    public ResponseEntity<ApiResponse<PagedResponse<OrderResponse>>> getByBuyer(
            @PathVariable UUID buyerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<OrderResponse> orders = orderService.findByBuyerId(buyerId, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(orders)));
    }

    @PostMapping("/{id}/cancel")
    @PreAuthorize("hasAnyRole('BUYER','VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<OrderResponse>> cancel(
            @PathVariable UUID id,
            @RequestBody(required = false) java.util.Map<String, String> body) {
        String reason = body != null ? body.get("reason") : null;
        return ResponseEntity.ok(ApiResponse.ok(orderService.cancelOrder(id, reason)));
    }

    @GetMapping("/{id}/tracking")
    @PreAuthorize("hasAnyRole('BUYER','VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<java.util.List<java.util.Map<String, Object>>>> tracking(
            @PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(orderService.getTracking(id)));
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
