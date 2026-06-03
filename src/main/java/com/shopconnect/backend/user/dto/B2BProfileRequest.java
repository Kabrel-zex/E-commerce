package com.shopconnect.backend.user.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class B2BProfileRequest {
    @NotBlank
    @Size(max = 200)
    private String companyName;

    @NotBlank
    @Pattern(regexp = "^\\d{14}$", message = "SIRET doit contenir exactement 14 chiffres")
    private String siret;

    @Size(max = 34)
    private String iban;

    @Size(max = 500)
    private String address;

    @Size(max = 100)
    private String city;

    @Size(max = 10)
    private String postalCode;

    @Size(max = 2)
    private String country;
}
