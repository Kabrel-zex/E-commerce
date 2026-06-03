package com.shopconnect.backend.vendor.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.dto.VendorResponse;
import com.shopconnect.backend.vendor.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin/vendors")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminVendorController {

    private final VendorRepository vendorRepository;

    @GetMapping("/all")
    public ResponseEntity<ApiResponse<PagedResponse<VendorResponse>>> listVendors(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Vendor> vendors = vendorRepository.findAll(PageRequest.of(page, size));
        PagedResponse<VendorResponse> response = PagedResponse.<VendorResponse>builder()
                .content(vendors.getContent().stream().map(this::toResponse).toList())
                .page(vendors.getNumber())
                .size(vendors.getSize())
                .totalElements(vendors.getTotalElements())
                .totalPages(vendors.getTotalPages())
                .first(vendors.isFirst())
                .last(vendors.isLast())
                .build();
        return ResponseEntity.ok(ApiResponse.ok(response));
    }

    @PatchMapping("/{id}/approve")
    public ResponseEntity<ApiResponse<VendorResponse>> approveVendor(@PathVariable UUID id) {
        Vendor vendor = vendorRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Vendor not found"));
        vendor.setApproved(true);
        vendorRepository.save(vendor);
        return ResponseEntity.ok(ApiResponse.ok(toResponse(vendor)));
    }

    @PatchMapping("/{id}/suspend")
    public ResponseEntity<ApiResponse<VendorResponse>> suspendVendor(@PathVariable UUID id) {
        Vendor vendor = vendorRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Vendor not found"));
        vendor.setActive(false);
        vendorRepository.save(vendor);
        return ResponseEntity.ok(ApiResponse.ok(toResponse(vendor)));
    }

    private VendorResponse toResponse(Vendor vendor) {
        return VendorResponse.builder()
                .id(vendor.getId())
                .name(vendor.getName())
                .slug(vendor.getSlug())
                .email(vendor.getEmail())
                .phone(vendor.getPhone())
                .logo(vendor.getLogo())
                .rating(vendor.getRating() != null ? vendor.getRating() : BigDecimal.ZERO)
                .approved(vendor.isApproved())
                .active(vendor.isActive())
                .build();
    }
}
