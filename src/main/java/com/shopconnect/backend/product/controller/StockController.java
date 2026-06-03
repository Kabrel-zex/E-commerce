package com.shopconnect.backend.product.controller;

import com.shopconnect.backend.product.service.StockService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/stock")
@RequiredArgsConstructor
public class StockController {

    private final StockService stockService;

    @PatchMapping("/reserve")
    public ResponseEntity<Void> reserveStock(
            @RequestParam UUID productId,
            @RequestParam UUID variantId,
            @RequestParam int qty) {
        stockService.reserveStock(productId, variantId, qty);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/confirm")
    public ResponseEntity<Void> confirmStock(
            @RequestParam UUID productId,
            @RequestParam UUID variantId,
            @RequestParam int qty) {
        stockService.confirmReservation(productId, variantId, qty);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/release")
    public ResponseEntity<Void> releaseStock(
            @RequestParam UUID productId,
            @RequestParam UUID variantId,
            @RequestParam int qty) {
        stockService.releaseReservation(productId, variantId, qty);
        return ResponseEntity.ok().build();
    }
}
