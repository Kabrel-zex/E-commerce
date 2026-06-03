package com.shopconnect.backend.payment.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.payment.dto.MobileMoneyDTO;
import com.shopconnect.backend.payment.dto.MobileMoneyRequest;
import com.shopconnect.backend.payment.service.MobileMoneyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/payments/mobile-money")
@RequiredArgsConstructor
public class MobileMoneyController {

    private final MobileMoneyService mobileMoneyService;

    @PostMapping("/initiate")
    public ResponseEntity<ApiResponse<MobileMoneyDTO>> initiatePayment(@RequestBody MobileMoneyRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(mobileMoneyService.initiatePayment(request)));
    }

    @GetMapping("/status/{reference}")
    public ResponseEntity<ApiResponse<MobileMoneyDTO>> checkStatus(@PathVariable String reference) {
        return ResponseEntity.ok(ApiResponse.ok(mobileMoneyService.checkStatus(reference)));
    }

    @PostMapping("/webhook")
    public ResponseEntity<String> handleOrangeWebhook(@RequestBody String payload) {
        mobileMoneyService.handleWebhook(payload);
        return ResponseEntity.ok("Webhook processed");
    }
}
