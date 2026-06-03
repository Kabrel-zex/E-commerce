package com.shopconnect.backend.payment.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.payment.domain.Payout;
import com.shopconnect.backend.payment.dto.PayoutResponse;
import com.shopconnect.backend.payment.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @GetMapping("/payouts")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<PagedResponse<PayoutResponse>>> listPayouts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<PayoutResponse> payouts = paymentService.findAllPayouts(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(payouts)));
    }

    @GetMapping("/payouts/vendor/{vendorId}")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<PagedResponse<PayoutResponse>>> getPayoutsByVendor(
            @PathVariable UUID vendorId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<PayoutResponse> payouts = paymentService.findPayoutsByVendorId(vendorId, PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(payouts)));
    }

    @PostMapping("/payouts")
    @PreAuthorize("hasAnyRole('VENDOR','ADMIN')")
    public ResponseEntity<ApiResponse<PayoutResponse>> createPayout(@RequestBody Payout payout) {
        return ResponseEntity.ok(ApiResponse.ok(paymentService.savePayout(payout)));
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
