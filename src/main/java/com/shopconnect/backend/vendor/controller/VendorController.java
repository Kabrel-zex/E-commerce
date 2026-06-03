package com.shopconnect.backend.vendor.controller;

import com.shopconnect.backend.auth.dto.AuthResponse;
import com.shopconnect.backend.auth.dto.RegisterRequest;
import com.shopconnect.backend.auth.service.AuthService;
import com.shopconnect.backend.common.dto.ApiResponse;
import com.shopconnect.backend.common.dto.PagedResponse;
import com.shopconnect.backend.common.exception.ResourceNotFoundException;
import com.shopconnect.backend.user.domain.Role;
import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.user.repository.UserRepository;
import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.domain.VendorStatus;
import com.shopconnect.backend.vendor.dto.VendorResponse;
import com.shopconnect.backend.vendor.mapper.VendorMapper;
import com.shopconnect.backend.vendor.repository.VendorRepository;
import com.shopconnect.backend.vendor.service.VendorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/vendors")
@RequiredArgsConstructor
public class VendorController {

    private final VendorService vendorService;
    private final VendorRepository vendorRepository;
    private final VendorMapper vendorMapper;
    private final UserRepository userRepository;
    private final AuthService authService;

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<VendorResponse>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<VendorResponse> vendors = vendorService.findAll(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(toPaged(vendors)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<VendorResponse>> getById(@PathVariable UUID id) {
        return vendorService.findById(id)
                .map(v -> ResponseEntity.ok(ApiResponse.ok(v)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/by-user/{userId}")
    public ResponseEntity<ApiResponse<VendorResponse>> getByUser(@PathVariable UUID userId) {
        return vendorService.findByUserId(userId)
                .map(v -> ResponseEntity.ok(ApiResponse.ok(v)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> registerWithProfile(
            @RequestBody Map<String, Object> body) {
        RegisterRequest registerRequest = new RegisterRequest();
        registerRequest.setFirstName((String) body.get("firstName"));
        registerRequest.setLastName((String) body.get("lastName"));
        registerRequest.setEmail((String) body.get("email"));
        registerRequest.setPassword((String) body.get("password"));
        registerRequest.setPhone((String) body.get("phone"));
        registerRequest.setRole("VENDOR");

        AuthResponse authResponse = authService.register(registerRequest);

        String name = body.getOrDefault("name", "My Shop").toString();
        String slug = generateSlug(name);
        Vendor vendor = Vendor.builder()
                .userId(authResponse.getUser().getId())
                .name(name)
                .slug(slug)
                .description(body.containsKey("description") ? body.get("description").toString() : null)
                .email(body.containsKey("email") ? body.get("email").toString() : authResponse.getUser().getEmail())
                .phone(body.containsKey("phone") ? body.get("phone").toString() : null)
                .payoutMethod(body.containsKey("payoutMethod") ? body.get("payoutMethod").toString() : null)
                .payoutReference(body.containsKey("payoutReference") ? body.get("payoutReference").toString() : null)
                .bankName(body.containsKey("bankName") ? body.get("bankName").toString() : null)
                .bankAccount(body.containsKey("bankAccount") ? body.get("bankAccount").toString() : null)
                .build();
        vendorRepository.save(vendor);

        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(authResponse));
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<VendorResponse>> register(
            @RequestBody Map<String, Object> body,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        if (vendorRepository.findByUserId(user.getId()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(ApiResponse.error("Vendor already exists for this user"));
        }
        String name = body.getOrDefault("name", "My Shop").toString();
        String slug = generateSlug(name);
        Vendor vendor = Vendor.builder()
                .userId(user.getId())
                .name(name)
                .slug(slug)
                .description(body.containsKey("description") ? body.get("description").toString() : null)
                .email(body.containsKey("email") ? body.get("email").toString() : user.getEmail())
                .phone(body.containsKey("phone") ? body.get("phone").toString() : null)
                .payoutMethod(body.containsKey("payoutMethod") ? body.get("payoutMethod").toString() : null)
                .payoutReference(body.containsKey("payoutReference") ? body.get("payoutReference").toString() : null)
                .bankName(body.containsKey("bankName") ? body.get("bankName").toString() : null)
                .bankAccount(body.containsKey("bankAccount") ? body.get("bankAccount").toString() : null)
                .build();
        user.setRole(Role.VENDOR);
        userRepository.save(user);
        VendorResponse saved = vendorService.save(vendor);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(saved));
    }

    @PatchMapping("/me")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<ApiResponse<VendorResponse>> updateMe(
            @RequestBody Map<String, Object> body,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        Vendor vendor = vendorRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Vendor not found"));
        if (body.containsKey("name")) vendor.setName(body.get("name").toString());
        if (body.containsKey("description")) vendor.setDescription(body.get("description").toString());
        if (body.containsKey("logo")) vendor.setLogo(body.get("logo").toString());
        if (body.containsKey("banner")) vendor.setBanner(body.get("banner").toString());
        if (body.containsKey("email")) vendor.setEmail(body.get("email").toString());
        if (body.containsKey("phone")) vendor.setPhone(body.get("phone").toString());
        if (body.containsKey("payoutMethod")) vendor.setPayoutMethod(body.get("payoutMethod").toString());
        if (body.containsKey("payoutReference")) vendor.setPayoutReference(body.get("payoutReference").toString());
        if (body.containsKey("bankName")) vendor.setBankName(body.get("bankName").toString());
        if (body.containsKey("bankAccount")) vendor.setBankAccount(body.get("bankAccount").toString());
        return ResponseEntity.ok(ApiResponse.ok(vendorMapper.toResponse(vendorRepository.save(vendor))));
    }

    private String generateSlug(String name) {
        String base = java.text.Normalizer.normalize(name, java.text.Normalizer.Form.NFD)
                .replaceAll("[\\p{InCombiningDiacriticalMarks}]", "")
                .toLowerCase()
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-|-$", "");
        String slug = base;
        int suffix = 1;
        while (vendorRepository.existsBySlug(slug)) {
            slug = base + "-" + suffix++;
        }
        return slug;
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
