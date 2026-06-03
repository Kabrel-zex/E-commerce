package com.shopconnect.backend.vendor.service;

import com.shopconnect.backend.vendor.domain.Shop;
import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.dto.ShopCreateRequest;
import com.shopconnect.backend.vendor.dto.ShopResponse;
import com.shopconnect.backend.vendor.mapper.ShopMapper;
import com.shopconnect.backend.vendor.repository.ShopRepository;
import com.shopconnect.backend.vendor.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ShopService {

    private final ShopRepository shopRepository;
    private final ShopMapper shopMapper;
    private final VendorRepository vendorRepository;

    @Transactional(readOnly = true)
    public Page<ShopResponse> findAll(Pageable pageable) {
        return shopRepository.findAll(pageable).map(shopMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<ShopResponse> findById(UUID id) {
        return shopRepository.findById(id).map(shopMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<ShopResponse> findBySlug(String slug) {
        return shopRepository.findBySlug(slug).map(shopMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<ShopResponse> findByVendorId(UUID vendorId, Pageable pageable) {
        return shopRepository.findByVendorId(vendorId, pageable).map(shopMapper::toResponse);
    }

    @Transactional
    public ShopResponse create(ShopCreateRequest request) {
        Vendor vendor = vendorRepository.findById(request.getVendorId())
                .orElseThrow(() -> new RuntimeException("Vendor not found"));
        Shop shop = Shop.builder()
                .vendor(vendor)
                .name(request.getName())
                .description(request.getDescription())
                .logo(request.getLogo())
                .banner(request.getBanner())
                .domain(request.getDomain())
                .email(request.getEmail())
                .phone(request.getPhone())
                .build();
        return shopMapper.toResponse(shopRepository.save(shop));
    }

    @Transactional
    public ShopResponse update(UUID id, ShopCreateRequest request) {
        Shop shop = shopRepository.findById(id).orElseThrow(() -> new RuntimeException("Shop not found"));
        shop.setName(request.getName());
        shop.setDescription(request.getDescription());
        shop.setLogo(request.getLogo());
        shop.setBanner(request.getBanner());
        shop.setDomain(request.getDomain());
        shop.setEmail(request.getEmail());
        shop.setPhone(request.getPhone());
        return shopMapper.toResponse(shopRepository.save(shop));
    }

    @Transactional
    public void deleteById(UUID id) {
        shopRepository.deleteById(id);
    }
}
