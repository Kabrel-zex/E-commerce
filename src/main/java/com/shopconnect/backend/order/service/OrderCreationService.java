package com.shopconnect.backend.order.service;

import com.shopconnect.backend.inventory.domain.InventoryItem;
import com.shopconnect.backend.inventory.repository.InventoryItemRepository;
import com.shopconnect.backend.notification.service.NotificationEmailService;
import com.shopconnect.backend.order.domain.Order;
import com.shopconnect.backend.order.domain.OrderItem;
import com.shopconnect.backend.order.domain.OrderStatus;
import com.shopconnect.backend.order.domain.PaymentStatus;
import com.shopconnect.backend.order.dto.OrderCreateRequest;
import com.shopconnect.backend.order.dto.OrderResponse;
import com.shopconnect.backend.order.mapper.OrderMapper;
import com.shopconnect.backend.order.repository.OrderRepository;
import com.shopconnect.backend.product.domain.Product;
import com.shopconnect.backend.product.repository.ProductRepository;
import com.shopconnect.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderCreationService {

    private final OrderRepository orderRepository;
    private final InventoryItemRepository inventoryRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final OrderMapper orderMapper;
    private final NotificationEmailService emailService;

    @Transactional
    public OrderResponse create(OrderCreateRequest request) {
        BigDecimal subtotal = BigDecimal.ZERO;
        for (var item : request.getItems()) {
            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found: " + item.getProductId()));
            InventoryItem inventory = inventoryRepository.findByProductId(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Inventory not found for product: " + item.getProductId()));
            if (inventory.getQuantity() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock for product: " + product.getTitle());
            }
            subtotal = subtotal.add(item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
        }
        BigDecimal shipping = request.getShippingAmount() != null ? request.getShippingAmount() : BigDecimal.ZERO;
        BigDecimal total = subtotal.add(shipping);

        Order order = Order.builder()
                .orderNumber("ORD-" + System.currentTimeMillis())
                .status(OrderStatus.PENDING)
                .buyerId(request.getBuyerId())
                .vendorId(request.getVendorId())
                .shopId(request.getShopId())
                .subtotalAmount(subtotal)
                .shippingAmount(shipping)
                .totalAmount(total)
                .paymentMethod(com.shopconnect.backend.order.domain.PaymentMethod.valueOf(request.getPaymentMethod()))
                .paymentStatus(PaymentStatus.PENDING)
                .notes(request.getNotes())
                .build();

        List<OrderItem> items = request.getItems().stream().map(i -> {
            Product product = productRepository.findById(i.getProductId()).orElseThrow();
            InventoryItem inventory = inventoryRepository.findByProductId(i.getProductId()).orElseThrow();
            inventory.setQuantity(inventory.getQuantity() - i.getQuantity());
            inventoryRepository.save(inventory);
            product.setTotalStock(product.getTotalStock() - i.getQuantity());
            productRepository.save(product);
            return OrderItem.builder()
                    .productId(i.getProductId())
                    .productName(product.getTitle())
                    .productImage(product.getImages() != null && !product.getImages().isEmpty() ? product.getImages().get(0) : null)
                    .quantity(i.getQuantity())
                    .unitPrice(i.getUnitPrice())
                    .totalPrice(i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                    .variantName(i.getVariantName())
                    .order(order)
                    .build();
        }).toList();
        order.setItems(items);

        if (request.getDeliveryAddress() != null) {
            var d = request.getDeliveryAddress();
            order.setDeliveryAddress(com.shopconnect.backend.order.domain.DeliveryAddress.builder()
                    .recipientName(d.getRecipientName())
                    .street(d.getStreet())
                    .apartment(d.getApartment())
                    .city(d.getCity())
                    .state(d.getState())
                    .country(d.getCountry())
                    .postalCode(d.getPostalCode())
                    .phone(d.getPhone())
                    .build());
        }

        Order saved = orderRepository.save(order);
        userRepository.findById(request.getBuyerId()).ifPresent(user -> {
            emailService.sendOrderConfirmation(user.getEmail(), saved.getOrderNumber(), total.toPlainString());
        });
        return orderMapper.toResponse(saved);
    }
}
