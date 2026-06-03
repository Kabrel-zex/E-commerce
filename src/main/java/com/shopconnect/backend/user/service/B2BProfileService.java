package com.shopconnect.backend.user.service;

import com.shopconnect.backend.common.exception.ResourceNotFoundException;
import com.shopconnect.backend.user.domain.B2BProfile;
import com.shopconnect.backend.user.dto.B2BProfileRequest;
import com.shopconnect.backend.user.repository.B2BProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class B2BProfileService {

    private final B2BProfileRepository b2bProfileRepository;

    @Transactional
    public B2BProfile createProfile(UUID userId, B2BProfileRequest request) {
        if (b2bProfileRepository.existsByUserId(userId)) {
            throw new IllegalStateException("B2B profile already exists for this user");
        }
        B2BProfile profile = B2BProfile.builder()
                .userId(userId)
                .companyName(request.getCompanyName())
                .siret(request.getSiret())
                .iban(request.getIban())
                .address(request.getAddress())
                .city(request.getCity())
                .postalCode(request.getPostalCode())
                .country(request.getCountry())
                .verified(false)
                .build();
        return b2bProfileRepository.save(profile);
    }

    @Transactional(readOnly = true)
    public B2BProfile getByUserId(UUID userId) {
        return b2bProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("B2B profile not found"));
    }

    @Transactional
    public B2BProfile updateProfile(UUID userId, B2BProfileRequest request) {
        B2BProfile profile = getByUserId(userId);
        if (request.getCompanyName() != null) profile.setCompanyName(request.getCompanyName());
        if (request.getSiret() != null) profile.setSiret(request.getSiret());
        if (request.getIban() != null) profile.setIban(request.getIban());
        if (request.getAddress() != null) profile.setAddress(request.getAddress());
        if (request.getCity() != null) profile.setCity(request.getCity());
        if (request.getPostalCode() != null) profile.setPostalCode(request.getPostalCode());
        if (request.getCountry() != null) profile.setCountry(request.getCountry());
        return b2bProfileRepository.save(profile);
    }
}
