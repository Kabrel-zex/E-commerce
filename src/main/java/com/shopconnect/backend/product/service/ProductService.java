package com.shopconnect.backend.product.service;

import com.shopconnect.backend.product.domain.Category;
import com.shopconnect.backend.product.domain.Product;
import com.shopconnect.backend.product.domain.ProductStatus;
import com.shopconnect.backend.product.domain.ProductVariant;
import com.shopconnect.backend.product.dto.*;
import com.shopconnect.backend.product.repository.CategoryRepository;
import com.shopconnect.backend.product.repository.ProductRepository;
import com.shopconnect.backend.review.repository.ReviewRepository;
import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.IntStream;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final VendorRepository vendorRepository;
    private final CategoryRepository categoryRepository;
    private final ReviewRepository reviewRepository;

    @Transactional(readOnly = true)
    public Page<ProductResponse> findAll(Pageable pageable) {
        return productRepository.findAll(pageable).map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<ProductResponse> findById(UUID id) {
        return productRepository.findById(id).map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<ProductResponse> findBySlug(String slug) {
        return productRepository.findBySlug(slug).map(this::toResponse);
    }

    @Transactional
    public ProductResponse save(Product product) {
        return toResponse(productRepository.save(product));
    }

    @Transactional
    public void deleteById(UUID id) {
        productRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public Page<ProductResponse> findByVendorId(UUID vendorId, Pageable pageable) {
        return productRepository.findByVendorId(vendorId, pageable).map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<ProductResponse> findByShopId(UUID shopId, Pageable pageable) {
        return productRepository.findByShopId(shopId, pageable).map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<ProductResponse> findByCategoryId(UUID categoryId, Pageable pageable) {
        return productRepository.findByCategoryId(categoryId, pageable).map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<ProductResponse> findByCategorySlug(String slug, Pageable pageable) {
        return categoryRepository.findBySlug(slug)
                .map(cat -> productRepository.findByCategoryId(cat.getId(), pageable).map(this::toResponse))
                .orElse(Page.empty(pageable));
    }

    @Transactional(readOnly = true)
    public Page<ProductResponse> findLowStock(Pageable pageable) {
        return productRepository.findByTotalStockLessThan(10, pageable).map(this::toResponse);
    }

    @Transactional
    public ProductResponse updateStock(UUID productId, int quantity) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setTotalStock(quantity);
        return toResponse(productRepository.save(product));
    }

    @Transactional
    public ProductResponse updateStatus(UUID productId, ProductStatus newStatus) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setStatus(newStatus);
        return toResponse(productRepository.save(product));
    }

    @Transactional
    public ProductResponse update(UUID productId, ProductCreateRequest request) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        if (request.getTitle() != null) product.setTitle(request.getTitle());
        if (request.getDescription() != null) product.setDescription(request.getDescription());
        if (request.getPrice() != null) product.setPrice(request.getPrice());
        if (request.getCategoryId() != null) product.setCategoryId(request.getCategoryId());
        product.setTotalStock(request.getTotalStock());
        return toResponse(productRepository.save(product));
    }

    @Transactional(readOnly = true)
    public long countByShopId(UUID shopId) {
        return productRepository.findByShopId(shopId, Pageable.unpaged()).getTotalElements();
    }

    public Product toEntity(ProductCreateRequest request) {
        return Product.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .price(request.getPrice())
                .comparePrice(request.getComparePrice())
                .currency(request.getCurrency())
                .vendorId(request.getVendorId())
                .shopId(request.getShopId())
                .categoryId(request.getCategoryId())
                .images(request.getImages())
                .tags(request.getTags())
                .totalStock(request.getTotalStock())
                .build();
    }

    public ProductResponse toResponse(Product product) {
        Vendor vendor = product.getVendorId() != null
                ? vendorRepository.findById(product.getVendorId()).orElse(null)
                : null;
        Category category = product.getCategoryId() != null
                ? categoryRepository.findById(product.getCategoryId()).orElse(null)
                : null;
        double avgRating = reviewRepository.findByProductId(product.getId(), Pageable.unpaged())
                .getContent().stream().mapToInt(r -> r.getRating()).average().orElse(0.0);
        int reviewCount = (int) reviewRepository.findByProductId(product.getId(), Pageable.unpaged())
                .getTotalElements();

        List<ProductImageDto> images = product.getImages() != null
                ? IntStream.range(0, product.getImages().size())
                .mapToObj(i -> ProductImageDto.builder()
                        .id(product.getId())
                        .url(product.getImages().get(i))
                        .alt(product.getTitle())
                        .position(i)
                        .build())
                .toList()
                : Collections.emptyList();

        List<ProductVariantDto> variants = product.getVariants() != null
                ? product.getVariants().stream().map(this::toVariantDto).toList()
                : Collections.emptyList();

        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getTitle())
                .slug(product.getSlug())
                .description(product.getDescription())
                .shopId(product.getShopId())
                .price(product.getPrice())
                .compareAtPrice(product.getComparePrice())
                .currency(product.getCurrency())
                .status(product.getStatus().name())
                .stock(product.getTotalStock())
                .sku("")
                .published(product.isPublished())
                .rating(avgRating)
                .reviewCount(reviewCount)
                .images(images)
                .tags(product.getTags())
                .category(category != null ? CategoryDto.builder()
                        .id(category.getId())
                        .name(category.getName())
                        .slug(category.getSlug())
                        .description(category.getDescription())
                        .image(category.getImage())
                        .parentId(category.getParentId())
                        .level(category.getLevel())
                        .productCount(category.getProductCount())
                        .build() : null)
                .vendor(vendor != null ? VendorSummaryDto.builder()
                        .id(vendor.getId())
                        .name(vendor.getName())
                        .slug(vendor.getSlug())
                        .logo(vendor.getLogo())
                        .rating(vendor.getRating() != null ? vendor.getRating().doubleValue() : 0.0)
                        .build() : null)
                .variants(variants)
                .attributes(Collections.emptyList())
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }

    private ProductVariantDto toVariantDto(ProductVariant variant) {
        return ProductVariantDto.builder()
                .id(variant.getId())
                .name(variant.getName())
                .sku(variant.getSku())
                .price(variant.getPriceAdjustment())
                .stock(variant.getStock())
                .build();
    }
}
