package com.shopconnect.backend.payment.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.payment.dto.RefundDTO;
import com.shopconnect.backend.payment.dto.RefundRequest;
import com.shopconnect.backend.payment.service.RefundService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/payments/refunds")
@RequiredArgsConstructor
public class RefundController {

    private final RefundService refundService;

    @PostMapping
    public ResponseEntity<ApiResponse<RefundDTO>> initiateRefund(
            @RequestParam UUID transactionId,
            @RequestBody RefundRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(refundService.initiateRefund(transactionId, request)));
    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<ApiResponse<RefundDTO>> getRefundStatus(@PathVariable UUID orderId) {
        return ResponseEntity.ok(ApiResponse.ok(refundService.getRefundStatus(orderId)));
    }
}
