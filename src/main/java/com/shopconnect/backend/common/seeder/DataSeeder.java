package com.shopconnect.backend.common.seeder;

import com.shopconnect.backend.notification.domain.Notification;
import com.shopconnect.backend.notification.repository.NotificationRepository;
import com.shopconnect.backend.order.domain.*;
import com.shopconnect.backend.order.repository.OrderRepository;
import com.shopconnect.backend.product.domain.Category;
import com.shopconnect.backend.product.domain.Product;
import com.shopconnect.backend.product.domain.ProductStatus;
import com.shopconnect.backend.product.repository.CategoryRepository;
import com.shopconnect.backend.product.repository.ProductRepository;
import com.shopconnect.backend.review.domain.Review;
import com.shopconnect.backend.review.domain.ReviewStatus;
import com.shopconnect.backend.review.repository.ReviewRepository;
import com.shopconnect.backend.user.domain.Role;
import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.user.repository.UserRepository;
import com.shopconnect.backend.vendor.domain.Shop;
import com.shopconnect.backend.vendor.domain.ShopStatus;
import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.domain.VendorStatus;
import com.shopconnect.backend.vendor.repository.ShopRepository;
import com.shopconnect.backend.vendor.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final VendorRepository vendorRepository;
    private final ShopRepository shopRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final NotificationRepository notificationRepository;
    private final ReviewRepository reviewRepository;
    private final PasswordEncoder passwordEncoder;

    private static final int RECORD_COUNT = 30;
    //private final String DEFAULT_PASSWORD = ""; // "password123"

    @EventListener(ApplicationReadyEvent.class)
    @Transactional
    public void seedData() {
        if (userRepository.count() > 5) {
            log.info("Database already seeded. Skipping data seeding.");
            return;
        }

        log.info("Starting data seeding...");

        List<User> users = seedUsers();
        List<Category> categories = seedCategories();
        List<Vendor> vendors = seedVendors(users);
        List<Shop> shops = seedShops(vendors);
        List<Product> products = seedProducts(shops, categories);
        List<Order> orders = seedOrders(users, vendors, shops, products);
        seedNotifications(users);
        seedReviews(users, products);

        log.info("Data seeding completed successfully!");
    }

    private List<User> seedUsers() {
        List<User> users = new ArrayList<>();
        String[] firstNames = {"Jean", "Marie", "Pierre", "Sophie", "Michel", "Isabelle", "Philippe", "Claire", "Jacques", "Nathalie", "Luc", "Françoise", "Paul", "Martine", "André", "Monique", "Louis", "Christine", "Bernard", "Danielle", "Henri", "Chantal", "Nicolas", "Brigitte", "Olivier", "Sylvie", "Patrick", "Annie", "David", "Élise"};
        String[] lastNames = {"Dupont", "Martin", "Bernard", "Dubois", "Thomas", "Robert", "Richard", "Petit", "Durand", "Leroy", "Moreau", "Simon", "Laurent", "Lefebvre", "Michel", "Garcia", "David", "Bertrand", "Roux", "Fournier", "Guerin", "Muller", "Lemoine", "Garcia", "Sanchez", "Fernandez", "Lopez", "Gomez", "Rodriguez", "Martinez"};

        for (int i = 0; i < RECORD_COUNT; i++) {
            Role role;
            if (i == 0) role = Role.ADMIN;
            else if (i < 10) role = Role.VENDOR;
            else role = Role.B2C_BUYER;

            String firstName = firstNames[i % firstNames.length];
            String lastName = lastNames[i % lastNames.length];
            String email = String.format("%s.%s%d@shopconnect.com", 
                firstName.toLowerCase(), lastName.toLowerCase(), i);

            User user = User.builder()
                .email(email)
                .passwordHash(passwordEncoder.encode("password123"))
                .firstName(firstName)
                .lastName(lastName)
                .name(firstName + " " + lastName)
                .phone("+22177" + String.format("%07d", i))
                .role(role)
                .isVerified(i < 20)
                .isActive(true)
                .twoFactorEnabled(false)
                .createdAt(LocalDateTime.now().minusDays(ThreadLocalRandom.current().nextInt(1, 365)))
                .build();

            users.add(userRepository.save(user));
        }

        log.info("Seeded {} users", users.size());
        return users;
    }

    private List<Category> seedCategories() {
        List<Category> categories = new ArrayList<>();
        String[] categoryNames = {"Électronique", "Mode", "Maison", "Sports", "Beauté", "Alimentation", "Livres", "Jouets", "Automobile", "Musique", "Jardin", "Bébé", "Santé", "High-Tech", "Art", "Bureautique", "Animalerie", "Voyage", "Bijoux", "Optique", "Fleurs", "Vin", "Bricolage", "Épicerie", "Sports", "Fitness", "Gaming", "Photo", "Informatique", "Téléphonie"};

        for (int i = 0; i < RECORD_COUNT; i++) {
            String name = categoryNames[i % categoryNames.length];
            if (i >= categoryNames.length) {
                name = name + " " + (i / categoryNames.length + 1);
            }

            Category category = Category.builder()
                .name(name)
                .slug(name.toLowerCase().replace(" ", "-") + "-" + i)
                .description("Catégorie pour " + name)
                .level(1)
                .productCount(ThreadLocalRandom.current().nextInt(10, 100))
                .createdAt(LocalDateTime.now().minusDays(ThreadLocalRandom.current().nextInt(1, 365)))
                .build();

            categories.add(categoryRepository.save(category));
        }

        log.info("Seeded {} categories", categories.size());
        return categories;
    }

    private List<Vendor> seedVendors(List<User> users) {
        List<Vendor> vendors = new ArrayList<>();
        List<User> vendorUsers = users.stream()
            .filter(u -> u.getRole() == Role.VENDOR)
            .toList();

        for (int i = 0; i < Math.min(RECORD_COUNT, vendorUsers.size()); i++) {
            User user = vendorUsers.get(i);
            String name = "Vendor " + (i + 1);
            
            Vendor vendor = Vendor.builder()
                .userId(user.getId())
                .name(name)
                .slug(name.toLowerCase().replace(" ", "-") + "-" + i)
                .description("Description for " + name)
                .email(user.getEmail())
                .phone(user.getPhone())
                .status(i < 8 ? VendorStatus.ACTIVE : VendorStatus.PENDING)
                .kycStatus(i < 8 ? "VERIFIED" : "PENDING")
                .stripeConnected(i < 5)
                .commissionRate(new BigDecimal("0.05"))
                .isSuspended(false)
                .productCount(ThreadLocalRandom.current().nextInt(5, 50))
                .shopCount(ThreadLocalRandom.current().nextInt(1, 5))
                .rating(BigDecimal.valueOf(ThreadLocalRandom.current().nextDouble(3.0, 5.0)))
                .reviewCount(ThreadLocalRandom.current().nextInt(10, 100))
                .createdAt(LocalDateTime.now().minusDays(ThreadLocalRandom.current().nextInt(1, 365)))
                .build();

            vendors.add(vendorRepository.save(vendor));
        }

        log.info("Seeded {} vendors", vendors.size());
        return vendors;
    }

    private List<Shop> seedShops(List<Vendor> vendors) {
        List<Shop> shops = new ArrayList<>();

        for (int i = 0; i < RECORD_COUNT; i++) {
            Vendor vendor = vendors.get(i % vendors.size());
            String name = "Shop " + (i + 1);
            
            Shop shop = Shop.builder()
                .vendor(vendor)
                .name(name)
                .slug(name.toLowerCase().replace(" ", "-") + "-" + i)
                .description("Description for " + name)
                .status(i < 20 ? ShopStatus.ACTIVE : ShopStatus.PENDING_REVIEW)
                .email(vendor.getEmail())
                .phone(vendor.getPhone())
                .productCount(ThreadLocalRandom.current().nextInt(5, 30))
                .orderCount(ThreadLocalRandom.current().nextInt(10, 200))
                .revenue(BigDecimal.valueOf(ThreadLocalRandom.current().nextDouble(1000, 100000)))
                .rating(BigDecimal.valueOf(ThreadLocalRandom.current().nextDouble(3.5, 5.0)))
                .reviewCount(ThreadLocalRandom.current().nextInt(5, 50))
                .createdAt(LocalDateTime.now().minusDays(ThreadLocalRandom.current().nextInt(1, 365)))
                .build();

            shops.add(shopRepository.save(shop));
        }

        log.info("Seeded {} shops", shops.size());
        return shops;
    }

    private List<Product> seedProducts(List<Shop> shops, List<Category> categories) {
        List<Product> products = new ArrayList<>();
        String[] productNames = {"iPhone", "Samsung Galaxy", "MacBook", "T-shirt", "Jean", "Robe", "Chaussures", "Sac", "Montre", "Lunettes", "Casque", "Enceinte", "Tablette", "Ordinateur", "Imprimante", "Clavier", "Souris", "Écran", "Disque dur", "Caméra", "Console", "Jeu vidéo", "Livre", "CD", "Vinyle", "Instrument", "Meuble", "Lampe", "Tapis", "Coussin"};

        for (int i = 0; i < RECORD_COUNT; i++) {
            Shop shop = shops.get(i % shops.size());
            Category category = categories.get(i % categories.size());
            String name = productNames[i % productNames.length] + " " + (i + 1);
            
            Product product = Product.builder()
                .slug(name.toLowerCase().replace(" ", "-") + "-" + i)
                .title(name)
                .description("Description détaillée pour " + name)
                .price(BigDecimal.valueOf(ThreadLocalRandom.current().nextDouble(10, 1000)))
                .comparePrice(BigDecimal.valueOf(ThreadLocalRandom.current().nextDouble(100, 1500)))
                .currency("XOF")
                .status(i < 25 ? ProductStatus.ACTIVE : ProductStatus.DRAFT)
                .vendorId(shop.getVendor().getId())
                .shopId(shop.getId())
                .categoryId(category.getId())
                .images(List.of("https://images.unsplash.com/photo-16070823488"+i+"4-0a96f2a4b9da?w=800&h=800&fit=crop&q=80"))
                .tags(List.of("tag1", "tag2", "tag3"))
                .totalStock(ThreadLocalRandom.current().nextInt(10, 100))
                .isPublished(i < 25)
                .createdAt(LocalDateTime.now().minusDays(ThreadLocalRandom.current().nextInt(1, 365)))
                .build();

            products.add(productRepository.save(product));
        }

        log.info("Seeded {} products", products.size());
        return products;
    }

    private List<Order> seedOrders(List<User> users, List<Vendor> vendors, List<Shop> shops, List<Product> products) {
        List<Order> orders = new ArrayList<>();
        List<User> buyers = users.stream()
            .filter(u -> u.getRole() == Role.B2C_BUYER)
            .toList();

        OrderStatus[] statuses = OrderStatus.values();
        PaymentMethod[] paymentMethods = PaymentMethod.values();
        PaymentStatus[] paymentStatuses = PaymentStatus.values();

        for (int i = 0; i < RECORD_COUNT; i++) {
            User buyer = buyers.get(i % buyers.size());
            Vendor vendor = vendors.get(i % vendors.size());
            Shop shop = shops.get(i % shops.size());
            
            BigDecimal subtotal = BigDecimal.valueOf(ThreadLocalRandom.current().nextDouble(100, 5000));
            BigDecimal shipping = BigDecimal.valueOf(ThreadLocalRandom.current().nextDouble(5, 50));
            BigDecimal total = subtotal.add(shipping);

            Order order = Order.builder()
                .orderNumber("ORD-" + System.currentTimeMillis() + "-" + i)
                .status(statuses[i % statuses.length])
                .buyerId(buyer.getId())
                .vendorId(vendor.getId())
                .shopId(shop.getId())
                .subtotalAmount(subtotal)
                .shippingAmount(shipping)
                .totalAmount(total)
                .paymentMethod(paymentMethods[i % paymentMethods.length])
                .paymentStatus(paymentStatuses[i % paymentStatuses.length])
                .trackingNumber("TRK" + ThreadLocalRandom.current().nextInt(100000, 999999))
                .carrier("DHL")
                .deliveryAddress(new DeliveryAddress(
                    buyer.getFirstName() + " " + buyer.getLastName(),
                    "123 Rue " + (i + 1),
                    "Apt " + (i + 1),
                    "Dakar",
                    "Dakar",
                    "Sénégal",
                    "12345",
                    "+22177" + String.format("%07d", i)
                ))
                .isPaid(i % 3 != 0)
                .createdAt(LocalDateTime.now().minusDays(ThreadLocalRandom.current().nextInt(1, 60)))
                .build();

            if (order.getStatus() == OrderStatus.SHIPPED || order.getStatus() == OrderStatus.DELIVERED) {
                order.setShippedAt(order.getCreatedAt().plusDays(1));
            }
            if (order.getStatus() == OrderStatus.DELIVERED) {
                order.setDeliveredAt(order.getCreatedAt().plusDays(3));
            }

            orders.add(orderRepository.save(order));
        }

        log.info("Seeded {} orders", orders.size());
        return orders;
    }

    private void seedNotifications(List<User> users) {
        String[] types = {"ORDER", "PAYMENT", "SHIPPING", "PROMOTION", "ACCOUNT", "REVIEW"};
        String[] titles = {"Nouvelle commande", "Paiement reçu", "Expédition", "Promotion", "Mise à jour compte", "Nouvel avis"};
        String[] messages = {
            "Vous avez reçu une nouvelle commande",
            "Votre paiement a été traité avec succès",
            "Votre commande a été expédiée",
            "Profitez de notre promotion spéciale",
            "Veuillez mettre à jour vos informations",
            "Un client a laissé un avis sur votre produit"
        };

        for (int i = 0; i < RECORD_COUNT; i++) {
            User user = users.get(i % users.size());
            int typeIndex = i % types.length;

            Notification notification = Notification.builder()
                .userId(user.getId())
                .type(types[typeIndex])
                .title(titles[typeIndex])
                .message(messages[typeIndex])
                .actionUrl("/action/" + i)
                .isRead(i % 2 == 0)
                .createdAt(LocalDateTime.now().minusDays(ThreadLocalRandom.current().nextInt(1, 30)))
                .build();

            notificationRepository.save(notification);
        }

        log.info("Seeded {} notifications", RECORD_COUNT);
    }

    private void seedReviews(List<User> users, List<Product> products) {
        ReviewStatus[] statuses = ReviewStatus.values();
        String[] titles = {"Excellent produit", "Très satisfait", "Bon rapport qualité-prix", "Déçu", "Parfait", "À recommander", "Superbe", "Correct", "Moyen", "Génial"};

        for (int i = 0; i < RECORD_COUNT; i++) {
            User user = users.get(i % users.size());
            Product product = products.get(i % products.size());

            Review review = Review.builder()
                .productId(product.getId())
                .productName(product.getTitle())
                .userId(user.getId())
                .userName(user.getName())
                .rating(ThreadLocalRandom.current().nextInt(3, 6))
                .title(titles[i % titles.length])
                .content("Ceci est un avis détaillé pour le produit " + product.getTitle() + ". Je suis globalement satisfait de mon achat.")
                .verified(i % 3 == 0)
                .helpful(ThreadLocalRandom.current().nextInt(0, 20))
                .status(statuses[i % statuses.length])
                .sellerResponse(i % 4 == 0 ? "Merci pour votre avis !" : null)
                .createdAt(LocalDateTime.now().minusDays(ThreadLocalRandom.current().nextInt(1, 90)))
                .build();

            reviewRepository.save(review);
        }

        log.info("Seeded {} reviews", RECORD_COUNT);
    }
}
