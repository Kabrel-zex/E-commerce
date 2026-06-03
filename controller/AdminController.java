package com.shopconnect.backend.admin.controller;

import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.common.exception.ResourceNotFoundException;
import com.shopconnect.backend.order.dto.OrderResponse;
import com.shopconnect.backend.order.service.OrderService;
import com.shopconnect.backend.product.dto.ProductResponse;
import com.shopconnect.backend.product.domain.ProductStatus;
import com.shopconnect.backend.product.service.ProductService;
import com.shopconnect.backend.user.domain.Role;
import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.user.dto.UserResponse;
import com.shopconnect.backend.user.mapper.UserMapper;
import com.shopconnect.backend.user.repository.UserRepository;
import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.domain.VendorStatus;
import com.shopconnect.backend.vendor.dto.VendorResponse;
import com.shopconnect.backend.vendor.repository.VendorRepository;
import com.shopconnect.backend.vendor.service.VendorService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final VendorService vendorService;
    private final VendorRepository vendorRepository;
    private final ProductService productService;
    private final OrderService orderService;

    // ── Users ─────────────────────────────────────────────────────────────────

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<PagedResponse<UserResponse>>> listUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String role,
            @RequestParam(required = false) String status) {
        Page<UserResponse> users = userRepository.findAll(PageRequest.of(page, size))
                .map(userMapper::toResponse);
        return ResponseEntity.ok(ApiResponse.ok(toPaged(users)));
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<ApiResponse<UserResponse>> getUser(@PathVariable UUID id) {
        return userRepository.findById(id)
                .map(u -> ResponseEntity.ok(ApiResponse.ok(userMapper.toResponse(u))))
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/users/{id}")
    public ResponseEntity<ApiResponse<UserResponse>> updateUser(
            @PathVariable UUID id,
            @RequestBody Map<String, Object> body) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (body.containsKey("isActive")) user.setActive((Boolean) body.get("isActive"));
        if (body.containsKey("role")) {
            try {
                String roleStr = body.get("role").toString();
                user.setRole(Role.valueOf(roleStr));
            } catch (IllegalArgumentException ignored) {}
        }
        return ResponseEntity.ok(ApiResponse.ok(userMapper.toResponse(userRepository.save(user))));
    }

    // ── Vendors ───────────────────────────────────────────────────────────────

    @GetMapping("/vendors")
    public ResponseEntity<ApiResponse<PagedResponse<VendorResponse>>> listVendors(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String kycStatus) {
        Page<VendorResponse> vendors;
        if (status != null) {
            try {
                VendorStatus vs = VendorStatus.valueOf(status);
                vendors = vendorRepository.findByStatus(vs, PageRequest.of(page, size))
                        .map(this::toVendorResponse);
            } catch (IllegalArgumentException e) {
                vendors = vendorService.findAll(PageRequest.of(page, size));
            }
        } else {
            vendors = vendorService.findAll(PageRequest.of(page, size));
        }
        return ResponseEntity.ok(ApiResponse.ok(toPaged(vendors)));
    }

    @PostMapping("/vendors/{id}/kyc")
    public ResponseEntity<ApiResponse<VendorResponse>> handleKyc(
            @PathVariable UUID id,
            @RequestBody Map<String, String> body) {
        String action = body.get("action");
        Vendor vendor = vendorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vendor not found"));
        if ("APPROVE".equals(action)) {
            vendor.setKycStatus("APPROVED");
            vendor.setStatus(VendorStatus.ACTIVE);
        } else if ("REJECT".equals(action)) {
            vendor.setKycStatus("REJECTED");
            vendor.setStatus(VendorStatus.REJECTED);
        }
        return ResponseEntity.ok(ApiResponse.ok(toVendorResponse(vendorRepository.save(vendor))));
    }

    // ── Products ──────────────────────────────────────────────────────────────

    @GetMapping("/products")
    public ResponseEntity<ApiResponse<PagedResponse<ProductResponse>>> listProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String status) {
        Page<ProductResponse> products = productService.findAll(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(products)));
    }

    @PostMapping("/products/{id}/moderate")
    public ResponseEntity<ApiResponse<ProductResponse>> moderateProduct(
            @PathVariable UUID id,
            @RequestBody Map<String, String> body) {
        String action = body.get("action");
        ProductStatus newStatus = "APPROVE".equals(action) ? ProductStatus.ACTIVE : ProductStatus.REJECTED;
        return ResponseEntity.ok(ApiResponse.ok(productService.updateStatus(id, newStatus)));
    }

    // ── Orders ────────────────────────────────────────────────────────────────

    @GetMapping("/orders")
    public ResponseEntity<ApiResponse<PagedResponse<OrderResponse>>> listOrders(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String status) {
        Page<OrderResponse> orders = orderService.findAll(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(orders)));
    }

    // ── Analytics ─────────────────────────────────────────────────────────────

    @GetMapping("/analytics")
    public ResponseEntity<ApiResponse<Map<String, Object>>> analytics() {
        long totalUsers = userRepository.count();
        long totalVendors = vendorRepository.count();
        Map<String, Object> data = new HashMap<>();
        data.put("totalUsers", totalUsers);
        data.put("totalVendors", totalVendors);
        data.put("totalOrders", orderService.findAll(PageRequest.of(0, 1)).getTotalElements());
        data.put("totalProducts", productService.findAll(PageRequest.of(0, 1)).getTotalElements());
        return ResponseEntity.ok(ApiResponse.ok(data));
    }

    // ── Settings ──────────────────────────────────────────────────────────────

    @GetMapping("/settings")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getSettings() {
        Map<String, Object> settings = new HashMap<>();
        settings.put("commissionRate", 0.05);
        settings.put("currency", "XOF");
        settings.put("maintenanceMode", false);
        return ResponseEntity.ok(ApiResponse.ok(settings));
    }

    @PatchMapping("/settings")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateSettings(
            @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(ApiResponse.ok(body));
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private VendorResponse toVendorResponse(Vendor v) {
        return VendorResponse.builder()
                .id(v.getId())
                .userId(v.getUserId())
                .name(v.getName())
                .slug(v.getSlug())
                .status(v.getStatus().name())
                .kycStatus(v.getKycStatus())
                .createdAt(v.getCreatedAt())
                .build();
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
