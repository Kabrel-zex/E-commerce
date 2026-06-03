package com.shopconnect.backend.user.service;

import com.shopconnect.backend.common.exception.ResourceNotFoundException;
import com.shopconnect.backend.user.domain.Address;
import com.shopconnect.backend.user.dto.AddressDto;
import com.shopconnect.backend.user.repository.AddressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AddressService {

    private final AddressRepository addressRepository;

    @Transactional(readOnly = true)
    public List<AddressDto> findByUserId(UUID userId) {
        return addressRepository.findByUserId(userId).stream().map(this::toDto).toList();
    }

    @Transactional
    public AddressDto create(UUID userId, AddressDto dto) {
        if (dto.isDefault()) {
            clearDefaults(userId);
        }
        Address address = Address.builder()
                .userId(userId)
                .label(dto.getLabel() != null ? dto.getLabel() : "Home")
                .recipientName(dto.getRecipientName() != null ? dto.getRecipientName() : "")
                .street(dto.getStreet() != null ? dto.getStreet() : "")
                .apartment(dto.getApartment())
                .city(dto.getCity() != null ? dto.getCity() : "")
                .country(dto.getCountry() != null ? dto.getCountry() : "")
                .postalCode(dto.getPostalCode())
                .phone(dto.getPhone())
                .isDefault(dto.isDefault())
                .build();
        return toDto(addressRepository.save(address));
    }

    @Transactional
    public AddressDto update(UUID userId, UUID addressId, AddressDto dto) {
        Address address = addressRepository.findById(addressId)
                .filter(a -> a.getUserId().equals(userId))
                .orElseThrow(() -> new ResourceNotFoundException("Address not found"));
        if (dto.isDefault() && !address.isDefault()) {
            clearDefaults(userId);
        }
        if (dto.getLabel() != null) address.setLabel(dto.getLabel());
        if (dto.getRecipientName() != null) address.setRecipientName(dto.getRecipientName());
        if (dto.getStreet() != null) address.setStreet(dto.getStreet());
        if (dto.getApartment() != null) address.setApartment(dto.getApartment());
        if (dto.getCity() != null) address.setCity(dto.getCity());
        if (dto.getCountry() != null) address.setCountry(dto.getCountry());
        if (dto.getPostalCode() != null) address.setPostalCode(dto.getPostalCode());
        if (dto.getPhone() != null) address.setPhone(dto.getPhone());
        address.setDefault(dto.isDefault());
        return toDto(addressRepository.save(address));
    }

    @Transactional
    public void delete(UUID userId, UUID addressId) {
        Address address = addressRepository.findById(addressId)
                .filter(a -> a.getUserId().equals(userId))
                .orElseThrow(() -> new ResourceNotFoundException("Address not found"));
        addressRepository.delete(address);
    }

    private void clearDefaults(UUID userId) {
        addressRepository.findByUserIdAndIsDefaultTrue(userId).ifPresent(a -> {
            a.setDefault(false);
            addressRepository.save(a);
        });
    }

    private AddressDto toDto(Address a) {
        return AddressDto.builder()
                .id(a.getId())
                .label(a.getLabel())
                .recipientName(a.getRecipientName())
                .street(a.getStreet())
                .apartment(a.getApartment())
                .city(a.getCity())
                .country(a.getCountry())
                .postalCode(a.getPostalCode())
                .phone(a.getPhone())
                .isDefault(a.isDefault())
                .build();
    }
}
