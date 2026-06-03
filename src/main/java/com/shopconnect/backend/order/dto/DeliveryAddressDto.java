package com.shopconnect.backend.order.dto;

import lombok.Data;

@Data
public class DeliveryAddressDto {
    private String recipientName;
    private String street;
    private String apartment;
    private String city;
    private String state;
    private String country;
    private String postalCode;
    private String phone;
}
