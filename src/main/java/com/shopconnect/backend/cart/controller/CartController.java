package com.shopconnect.backend.cart.controller;

import com.shopconnect.backend.cart.dto.CartResponse;
import com.shopconnect.backend.cart.service.CartService;
import com.shopconnect.backend.common.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/carts")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasAnyRole('BUYER','ADMIN')")
    public ResponseEntity<ApiResponse<CartResponse>> getByUser(@PathVariable UUID userId) {
        return cartService.findByUserId(userId)
                .map(c -> ResponseEntity.ok(ApiResponse.ok(c)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/items")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ApiResponse<CartResponse>> addItem(
            @RequestParam UUID userId,
            @RequestParam UUID productId,
            @RequestParam(required = false) UUID variantId,
            @RequestParam(defaultValue = "1") int quantity) {
        return ResponseEntity.ok(ApiResponse.ok(cartService.addItem(userId, productId, variantId, quantity)));
    }

    @PatchMapping("/items")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ApiResponse<CartResponse>> updateItem(
            @RequestParam UUID userId,
            @RequestParam UUID productId,
            @RequestParam int quantity) {
        return ResponseEntity.ok(ApiResponse.ok(cartService.updateItemQuantity(userId, productId, quantity)));
    }

    @DeleteMapping("/items")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ApiResponse<CartResponse>> removeItem(
            @RequestParam UUID userId,
            @RequestParam UUID productId) {
        return ResponseEntity.ok(ApiResponse.ok(cartService.removeItem(userId, productId)));
    }

    @DeleteMapping("/clear")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ApiResponse<CartResponse>> clearCart(@RequestParam UUID userId) {
        return ResponseEntity.ok(ApiResponse.ok(cartService.clearCart(userId)));
    }

    @PostMapping("/merge")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ApiResponse<CartResponse>> mergeCart(
            @RequestParam UUID userId,
            @RequestParam UUID sessionCartId) {
        return ResponseEntity.ok(ApiResponse.ok(cartService.mergeCart(userId, sessionCartId)));
    }
}
