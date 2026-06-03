package com.shopconnect.backend.delivery.service;

import com.shopconnect.backend.delivery.domain.DeliveryZone;
import com.shopconnect.backend.delivery.dto.QuoteDTO;
import com.shopconnect.backend.delivery.dto.QuoteRequestDTO;
import com.shopconnect.backend.delivery.repository.DeliveryZoneRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class QuoteService {

    private final DeliveryZoneRepository deliveryZoneRepository;

    public List<QuoteDTO> calculateQuotes(QuoteRequestDTO request) {
        DeliveryZone zone = deliveryZoneRepository
                .findByCountry(request.getToCountry())
                .orElseGet(() -> DeliveryZone.builder()
                        .name("INTERNATIONAL")
                        .costPerKg(BigDecimal.valueOf(5000))
                        .freeShippingThreshold(BigDecimal.valueOf(100_000))
                        .estimatedDays(7)
                        .build());

        List<QuoteDTO> quotes = new ArrayList();

        // DHL Express stub
        try {
            List<Map<String, Object>> rates = getDhlRates(
                    request.getFromCountry(), request.getToCountry(), request.getWeightKg());

            for (Map<String, Object> rate : rates) {
                BigDecimal price = new BigDecimal(String.valueOf(
                        rate.getOrDefault("price", zone.getCostPerKg()
                                .multiply(request.getWeightKg()))));

                boolean freeShipping = applyFreeShippingRule(
                        BigDecimal.valueOf(request.getOrderAmount()), zone);

                quotes.add(QuoteDTO.builder()
                        .carrier("DHL_EXPRESS")
                        .service(String.valueOf(rate.getOrDefault("service", "EXPRESS")))
                        .price(freeShipping ? BigDecimal.ZERO : price)
                        .estimatedDays((int) rate.getOrDefault("days", zone.getEstimatedDays()))
                        .freeShipping(freeShipping)
                        .zone(zone.getName())
                        .build());
            }
        } catch (Exception e) {
            log.warn("DHL rates unavailable, using zone fallback: {}", e.getMessage());
            quotes.add(buildFallbackQuote(zone, request));
        }

        // LOCAL_COURIER for domestic
        if (request.getFromCountry().equalsIgnoreCase(request.getToCountry())) {
            boolean freeShipping = applyFreeShippingRule(
                    BigDecimal.valueOf(request.getOrderAmount()), zone);
            quotes.add(QuoteDTO.builder()
                    .carrier("LOCAL_COURIER")
                    .service("STANDARD")
                    .price(freeShipping ? BigDecimal.ZERO : zone.getBaseCost())
                    .estimatedDays(2)
                    .freeShipping(freeShipping)
                    .zone(zone.getName())
                    .build());
        }

        return quotes;
    }

    private boolean applyFreeShippingRule(BigDecimal orderAmount, DeliveryZone zone) {
        if (zone.getFreeShippingThreshold() == null) return false;
        return orderAmount.compareTo(zone.getFreeShippingThreshold()) >= 0;
    }

    private QuoteDTO buildFallbackQuote(DeliveryZone zone, QuoteRequestDTO req) {
        BigDecimal price = zone.getCostPerKg() != null
                ? zone.getCostPerKg().multiply(req.getWeightKg())
                : BigDecimal.valueOf(5000);
        return QuoteDTO.builder()
                .carrier("DHL_EXPRESS")
                .service("EXPRESS")
                .price(price)
                .estimatedDays(zone.getEstimatedDays())
                .zone(zone.getName())
                .build();
    }

    // DHL stub - returns mock rates
    private List<Map<String, Object>> getDhlRates(String from, String to, BigDecimal weight) {
        List<Map<String, Object>> rates = new ArrayList<>();
        rates.add(Map.of(
                "service", "EXPRESS",
                "price", weight.multiply(BigDecimal.valueOf(6000)),
                "days", 3
        ));
        rates.add(Map.of(
                "service", "STANDARD",
                "price", weight.multiply(BigDecimal.valueOf(4000)),
                "days", 5
        ));
        return rates;
    }
}
