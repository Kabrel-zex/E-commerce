package com.shopconnect.backend.promotion.service;

import com.shopconnect.backend.promotion.domain.Promotion;
import com.shopconnect.backend.promotion.dto.PromotionResponse;
import com.shopconnect.backend.promotion.mapper.PromotionMapper;
import com.shopconnect.backend.promotion.repository.PromotionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PromotionService {

    private final PromotionRepository promotionRepository;
    private final PromotionMapper promotionMapper;

    @Transactional(readOnly = true)
    public Page<PromotionResponse> findAll(Pageable pageable) {
        return promotionRepository.findAll(pageable).map(promotionMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<PromotionResponse> findByShopId(UUID shopId, Pageable pageable) {
        return promotionRepository.findByShopId(shopId, pageable).map(promotionMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<PromotionResponse> findByCode(String code) {
        return promotionRepository.findByCode(code).map(promotionMapper::toResponse);
    }

    @Transactional
    public PromotionResponse save(Promotion promotion) {
        return promotionMapper.toResponse(promotionRepository.save(promotion));
    }

    @Transactional
    public void deleteById(UUID id) {
        promotionRepository.deleteById(id);
    }
}
