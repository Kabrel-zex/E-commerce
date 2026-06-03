package com.shopconnect.backend.order.domain;

import jakarta.persistence.Embeddable;
import lombok.*;

@Embeddable
@Getter @Setter @Builder
@NoArgsConstructor @AllArgsConstructor
public class DeliveryAddress {

    private String recipientName;
    private String street;
    private String apartment;
    private String city;
    private String state;
    private String country;
    private String postalCode;
    private String phone;
}
