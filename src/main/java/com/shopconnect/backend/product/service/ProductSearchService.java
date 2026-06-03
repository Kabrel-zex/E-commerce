package com.shopconnect.backend.product.service;

import com.shopconnect.backend.product.dto.ProductResponse;
import com.shopconnect.backend.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProductSearchService {

    private final ProductRepository productRepository;
    private final ProductService productService;

    @Transactional(readOnly = true)
    public Page<ProductResponse> search(String query, Pageable pageable) {
        return productRepository.findByTitleContainingIgnoreCase(query, pageable)
                .map(productService::toResponse);
    }
}
