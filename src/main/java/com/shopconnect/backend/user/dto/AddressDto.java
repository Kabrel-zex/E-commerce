package com.shopconnect.backend.user.dto;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class AddressDto {
    private UUID id;
    private String label;
    private String recipientName;
    private String street;
    private String apartment;
    private String city;
    private String country;
    private String postalCode;
    private String phone;
    private boolean isDefault;
}
