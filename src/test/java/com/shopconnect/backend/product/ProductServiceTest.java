package com.shopconnect.backend.product;

import com.shopconnect.backend.product.domain.Product;
import com.shopconnect.backend.product.domain.ProductStatus;
import com.shopconnect.backend.product.dto.ProductResponse;
import com.shopconnect.backend.product.repository.CategoryRepository;
import com.shopconnect.backend.product.repository.ProductRepository;
import com.shopconnect.backend.product.service.ProductService;
import com.shopconnect.backend.review.repository.ReviewRepository;
import com.shopconnect.backend.vendor.repository.VendorRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private VendorRepository vendorRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @Mock
    private ReviewRepository reviewRepository;

    @InjectMocks
    private ProductService productService;

    @Test
    void shouldReturnPagedProducts() {
        Product product = Product.builder()
                .id(UUID.randomUUID())
                .title("Test Product")
                .slug("test-product")
                .price(BigDecimal.valueOf(100))
                .status(ProductStatus.ACTIVE)
                .vendorId(UUID.randomUUID())
                .categoryId(UUID.randomUUID())
                .build();

        when(productRepository.findAll(PageRequest.of(0, 20))).thenReturn(new PageImpl<>(List.of(product)));
        when(vendorRepository.findById(product.getVendorId())).thenReturn(Optional.empty());
        when(categoryRepository.findById(product.getCategoryId())).thenReturn(Optional.empty());
        when(reviewRepository.findByProductId(product.getId(), PageRequest.of(0, 1))).thenReturn(new PageImpl<>(List.of()));

        Page<ProductResponse> result = productService.findAll(PageRequest.of(0, 20));

        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getName()).isEqualTo("Test Product");
    }
}
