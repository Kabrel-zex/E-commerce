package com.shopconnect.backend.cart.service;

import com.shopconnect.backend.cart.domain.Cart;
import com.shopconnect.backend.cart.domain.CartItem;
import com.shopconnect.backend.cart.dto.CartItemResponse;
import com.shopconnect.backend.cart.dto.CartResponse;
import com.shopconnect.backend.cart.repository.CartItemRepository;
import com.shopconnect.backend.cart.repository.CartRepository;
import com.shopconnect.backend.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public Optional<CartResponse> findByUserId(UUID userId) {
        return cartRepository.findByUserId(userId).map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<CartResponse> findById(UUID id) {
        return cartRepository.findById(id).map(this::toResponse);
    }

    @Transactional
    public CartResponse addItem(UUID userId, UUID productId, UUID variantId, int quantity) {
        validateStock(productId, variantId, quantity);

        Cart cart = cartRepository.findByUserId(userId).orElseGet(() -> {
            Cart c = Cart.builder().userId(userId).build();
            return cartRepository.save(c);
        });

        Optional<CartItem> existing = cart.getItems().stream()
                .filter(i -> i.getProductId().equals(productId)
                        && (variantId == null || variantId.equals(i.getVariantId())))
                .findFirst();

        if (existing.isPresent()) {
            existing.get().setQuantity(existing.get().getQuantity() + quantity);
            cartItemRepository.save(existing.get());
        } else {
            var product = productRepository.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            CartItem item = CartItem.builder()
                    .cart(cart)
                    .productId(productId)
                    .variantId(variantId)
                    .productName(product.getTitle())
                    .productImage(product.getImages() != null && !product.getImages().isEmpty()
                            ? product.getImages().get(0) : null)
                    .unitPrice(product.getPrice())
                    .quantity(quantity)
                    .variantName("")
                    .build();
            cart.getItems().add(item);
            cartItemRepository.save(item);
        }

        return toResponse(cartRepository.save(cart));
    }

    @Transactional
    public CartResponse updateItemQuantity(UUID userId, UUID productId, int quantity) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        CartItem item = cart.getItems().stream()
                .filter(i -> i.getProductId().equals(productId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        if (quantity <= 0) {
            cartItemRepository.delete(item);
            cart.getItems().remove(item);
        } else {
            item.setQuantity(quantity);
            cartItemRepository.save(item);
        }
        return toResponse(cartRepository.save(cart));
    }

    @Transactional
    public CartResponse removeItem(UUID userId, UUID productId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        CartItem item = cart.getItems().stream()
                .filter(i -> i.getProductId().equals(productId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        cartItemRepository.delete(item);
        cart.getItems().remove(item);
        return toResponse(cartRepository.save(cart));
    }

    @Transactional
    public CartResponse clearCart(UUID userId) {
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        cartItemRepository.deleteAll(cart.getItems());
        cart.getItems().clear();
        return toResponse(cartRepository.save(cart));
    }

    @Transactional
    public CartResponse mergeCart(UUID userId, UUID sessionCartId) {
        Cart userCart = cartRepository.findByUserId(userId).orElseGet(() -> {
            Cart c = Cart.builder().userId(userId).build();
            return cartRepository.save(c);
        });
        Cart sessionCart = cartRepository.findById(sessionCartId).orElse(null);
        if (sessionCart != null) {
            for (CartItem sessionItem : sessionCart.getItems()) {
                Optional<CartItem> existing = userCart.getItems().stream()
                        .filter(i -> i.getProductId().equals(sessionItem.getProductId())
                                && (sessionItem.getVariantId() == null 
                                        || sessionItem.getVariantId().equals(i.getVariantId())))
                        .findFirst();
                if (existing.isPresent()) {
                    existing.get().setQuantity(existing.get().getQuantity() + sessionItem.getQuantity());
                    cartItemRepository.save(existing.get());
                } else {
                    sessionItem.setCart(userCart);
                    userCart.getItems().add(sessionItem);
                    cartItemRepository.save(sessionItem);
                }
            }
            cartRepository.save(userCart);
            cartRepository.delete(sessionCart);
            log.info("Merged session cart {} into user cart {}", sessionCartId, userId);
        }
        return toResponse(userCart);
    }

    private void validateStock(UUID productId, UUID variantId, int quantity) {
        var product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        if (product.getTotalStock() < quantity) {
            throw new IllegalStateException("Insufficient stock for product " + productId);
        }
    }

    private CartResponse toResponse(Cart cart) {
        List<CartItemResponse> items = cart.getItems().stream()
                .map(this::toItemResponse)
                .toList();

        BigDecimal subtotal = items.stream()
                .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal shipping = BigDecimal.ZERO;
        BigDecimal tax = BigDecimal.ZERO;
        BigDecimal discount = BigDecimal.ZERO;
        BigDecimal total = subtotal.add(shipping).add(tax).subtract(discount);
        int itemCount = items.stream().mapToInt(CartItemResponse::getQuantity).sum();

        return CartResponse.builder()
                .id(cart.getId())
                .items(items)
                .subtotal(subtotal)
                .shipping(shipping)
                .tax(tax)
                .discount(discount)
                .total(total)
                .itemCount(itemCount)
                .updatedAt(LocalDateTime.now())
                .build();
    }

    private CartItemResponse toItemResponse(CartItem item) {
        return CartItemResponse.builder()
                .id(item.getId())
                .productId(item.getProductId())
                .name(item.getProductName())
                .image(item.getProductImage())
                .price(item.getUnitPrice())
                .quantity(item.getQuantity())
                .maxQuantity(item.getQuantity())
                .variantLabel(item.getVariantName())
                .sku("")
                .build();
    }
}
