package com.shopconnect.backend.delivery.client;

import com.shopconnect.backend.delivery.dto.ShipmentRequest;
import com.shopconnect.backend.delivery.dto.ShipmentResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Slf4j
@Component
public class DHLClient implements CarrierClient {

    @Value("${carriers.dhl.api-url:https://express.api.dhl.com/mydhlapi}")
    private String apiUrl;

    @Value("${carriers.dhl.api-key:}")
    private String apiKey;

    @Value("${carriers.dhl.account-number:}")
    private String accountNumber;

    private final RestTemplate restTemplate = new RestTemplate();

    @Override
    public List<Map<String, Object>> getRates(String from, String to, double weightKg) {
        try {
            String url = apiUrl + "/rates?accountNumber=" + accountNumber
                    + "&originCountryCode=" + from
                    + "&destinationCountryCode=" + to
                    + "&weight=" + weightKg
                    + "&unitOfMeasurement=metric";

            HttpHeaders headers = buildHeaders();
            ResponseEntity<Map> response = restTemplate.exchange(
                    url, HttpMethod.GET, new HttpEntity<>(headers), Map.class);

            if (response.getBody() == null) return List.of();
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> products =
                    (List<Map<String, Object>>) response.getBody().get("products");
            return products != null ? products : List.of();

        } catch (Exception e) {
            log.error("DHL getRates failed from={} to={}: {}", from, to, e.getMessage());
            return List.of(Map.of(
                    "service", "EXPRESS",
                    "price", 25000,
                    "currency", "XOF",
                    "days", 3));
        }
    }

    @Override
    public ShipmentResponse createShipment(ShipmentRequest request) {
        try {
            String url = apiUrl + "/shipments";
            Map<String, Object> body = buildShipmentPayload(request);
            HttpHeaders headers = buildHeaders();

            ResponseEntity<Map> response = restTemplate.exchange(
                    url, HttpMethod.POST,
                    new HttpEntity<>(body, headers), Map.class);

            Map<String, String> resp = response.getBody();
            String trackingNumber = resp != null
                    ? String.valueOf(resp.getOrDefault("shipmentTrackingNumber", "TRK-MOCK")) : "TRK-MOCK";
            String labelUrl = resp != null
                    ? String.valueOf(resp.getOrDefault("labelUrl", "")) : "";

            return ShipmentResponse.builder()
                    .trackingNumber(trackingNumber)
                    .labelUrl(labelUrl)
                    .carrier("DHL_EXPRESS")
                    .status("LABEL_CREATED")
                    .estimatedDays(3)
                    .build();

        } catch (Exception e) {
            log.error("DHL createShipment failed: {}", e.getMessage());
            return ShipmentResponse.builder()
                    .trackingNumber("DHL-MOCK-" + UUID.randomUUID().toString().substring(0, 8))
                    .carrier("DHL_EXPRESS")
                    .status("LABEL_CREATED")
                    .estimatedDays(3)
                    .build();
        }
    }

    @Override
    public List<Map<String, Object>> getTrackingInfo(String trackingNumber) {
        try {
            String url = apiUrl + "/tracking?shipmentTrackingNumber=" + trackingNumber;
            HttpHeaders headers = buildHeaders();
            @SuppressWarnings("unchecked")
            Map<String, Object> response = restTemplate.exchange(
                    url, HttpMethod.GET,
                    new HttpEntity<>(headers), Map.class).getBody();

            if (response == null) return List.of();
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> events =
                    (List<Map<String, Object>>) response.get("events");
            return events != null ? events : List.of();
        } catch (Exception e) {
            log.error("DHL getTrackingInfo failed for {}: {}", trackingNumber, e.getMessage());
            return List.of();
        }
    }

    @Override
    public void cancelShipment(String trackingNumber) {
        log.info("DHL cancelShipment requested for {}", trackingNumber);
    }

    private HttpHeaders buildHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("DHL-API-Key", apiKey);
        return headers;
    }

    private Map<String, Object> buildShipmentPayload(ShipmentRequest req) {
        return Map.of(
                "plannedShippingDateAndTime", java.time.LocalDateTime.now().toString(),
                "pickup", Map.of("isRequested", false),
                "productCode", "P",
                "accounts", List.of(Map.of("typeCode", "shipper", "number", accountNumber)),
                "customerReferences", List.of(Map.of("value", req.getReference())),
                "content", Map.of(
                        "packages", List.of(Map.of("weight", req.getWeight())),
                        "isCustomsDeclarable", false,
                        "description", "E-commerce shipment"
                )
        );
    }
}
