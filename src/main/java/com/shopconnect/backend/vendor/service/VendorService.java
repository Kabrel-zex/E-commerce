package com.shopconnect.backend.vendor.service;

import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.dto.VendorResponse;
import com.shopconnect.backend.vendor.mapper.VendorMapper;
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
public class VendorService {

    private final VendorRepository vendorRepository;
    private final VendorMapper vendorMapper;

    @Transactional(readOnly = true)
    public Page<VendorResponse> findAll(Pageable pageable) {
        return vendorRepository.findAll(pageable).map(vendorMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<VendorResponse> findById(UUID id) {
        return vendorRepository.findById(id).map(vendorMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<VendorResponse> findByUserId(UUID userId) {
        return vendorRepository.findByUserId(userId).map(vendorMapper::toResponse);
    }

    @Transactional
    public VendorResponse save(Vendor vendor) {
        return vendorMapper.toResponse(vendorRepository.save(vendor));
    }

    @Transactional
    public void deleteById(UUID id) {
        vendorRepository.deleteById(id);
    }
}
