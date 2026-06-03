package com.shopconnect.backend.product.repository;

import com.shopconnect.backend.product.domain.Product;
import com.shopconnect.backend.product.domain.ProductStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProductRepository extends JpaRepository<Product, UUID> {
    Optional<Product> findBySlug(String slug);
    Page<Product> findByVendorId(UUID vendorId, Pageable pageable);
    Page<Product> findByShopId(UUID shopId, Pageable pageable);
    Page<Product> findByCategoryId(UUID categoryId, Pageable pageable);
    Page<Product> findByTitleContainingIgnoreCase(String title, Pageable pageable);
    long countByVendorId(UUID vendorId);
    Page<Product> findByTotalStockLessThan(int threshold, Pageable pageable);

    @Query("""
        SELECT p FROM Product p WHERE
        p.status = :status AND p.isPublished = true
        AND (:q IS NULL OR (LOWER(p.title) LIKE LOWER(CONCAT('%', :q, '%'))
             OR LOWER(p.description) LIKE LOWER(CONCAT('%', :q, '%'))))
        AND (:categoryId IS NULL OR p.categoryId = :categoryId)
        AND (:vendorId IS NULL OR p.vendorId = :vendorId)
        AND (:minPrice IS NULL OR p.price >= :minPrice)
        AND (:maxPrice IS NULL OR p.price <= :maxPrice)
        """)
    Page<Product> search(
        @Param("q") String q,
        @Param("categoryId") UUID categoryId,
        @Param("vendorId") UUID vendorId,
        @Param("minPrice") BigDecimal minPrice,
        @Param("maxPrice") BigDecimal maxPrice,
        @Param("status") ProductStatus status,
        Pageable pageable
    );

    @Query("""
        SELECT p.categoryId, COUNT(p) FROM Product p WHERE
        p.status = :status AND p.isPublished = true
        AND (:q IS NULL OR (LOWER(p.title) LIKE LOWER(CONCAT('%', :q, '%'))
             OR LOWER(p.description) LIKE LOWER(CONCAT('%', :q, '%'))))
        GROUP BY p.categoryId
        """)
    List<Object[]> countByCategory(@Param("q") String q, @Param("status") ProductStatus status);

    @Query("""
        SELECT p.vendorId, COUNT(p) FROM Product p WHERE
        p.status = :status AND p.isPublished = true
        AND (:q IS NULL OR (LOWER(p.title) LIKE LOWER(CONCAT('%', :q, '%'))
             OR LOWER(p.description) LIKE LOWER(CONCAT('%', :q, '%'))))
        GROUP BY p.vendorId
        """)
    List<Object[]> countByVendor(@Param("q") String q, @Param("status") ProductStatus status);
}
