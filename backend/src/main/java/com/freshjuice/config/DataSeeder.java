package com.freshjuice.config;

import com.freshjuice.entity.Address;
import com.freshjuice.entity.Order;
import com.freshjuice.entity.OrderItem;
import com.freshjuice.entity.Product;
import com.freshjuice.entity.User;
import com.freshjuice.repository.AddressRepository;
import com.freshjuice.repository.OrderRepository;
import com.freshjuice.repository.ProductRepository;
import com.freshjuice.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;

@Component
public class DataSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final AddressRepository addressRepository;
    private final OrderRepository orderRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.seed.enabled:true}")
    private boolean adminSeedEnabled;

    @Value("${app.admin.name:Shop Admin}")
    private String adminName;

    @Value("${app.admin.email:}")
    private String adminEmail;

    @Value("${app.admin.phone:9876543210}")
    private String adminPhone;

    @Value("${app.admin.password:}")
    private String adminPassword;

    @Value("${app.demo.customer.seed.enabled:false}")
    private boolean demoCustomerSeedEnabled;

    public DataSeeder(UserRepository userRepository,
                      ProductRepository productRepository,
                      AddressRepository addressRepository,
                      OrderRepository orderRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.addressRepository = addressRepository;
        this.orderRepository = orderRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        seedAdmin();
        if (demoCustomerSeedEnabled) {
            seedDemoCustomerAndOrder();
        }
    }

    private void seedAdmin() {
        if (!adminSeedEnabled) {
            return;
        }
        if (adminEmail == null || adminEmail.isBlank() || adminPassword == null || adminPassword.isBlank()) {
            if (!userRepository.existsByRole("ROLE_ADMIN")) {
                log.warn("No ROLE_ADMIN account found and ADMIN_EMAIL / ADMIN_PASSWORD are not configured. " +
                        "Set ADMIN_EMAIL and ADMIN_PASSWORD environment variables to seed the initial owner admin account.");
            }
            return;
        }

        String normalizedEmail = adminEmail.trim().toLowerCase();
        Optional<User> existingOpt = userRepository.findByEmail(normalizedEmail);
        if (existingOpt.isEmpty()) {
            User admin = new User();
            admin.setName(adminName != null && !adminName.isBlank() ? adminName.trim() : "Shop Admin");
            admin.setEmail(normalizedEmail);
            admin.setPhone(adminPhone != null && !adminPhone.isBlank() ? adminPhone.trim() : "9876543210");
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole("ROLE_ADMIN");
            admin.setCreatedAt(LocalDateTime.now());
            userRepository.save(admin);
            log.info("Seeded initial Owner Admin account: {}", normalizedEmail);
        } else {
            User existing = existingOpt.get();
            if (!isBcryptHash(existing.getPassword())) {
                existing.setPassword(passwordEncoder.encode(adminPassword));
                existing.setRole("ROLE_ADMIN");
                userRepository.save(existing);
                log.info("Upgraded existing admin password to BCrypt for: {}", normalizedEmail);
            }
        }
    }

    private void seedDemoCustomerAndOrder() {
        String demoEmail = "alex@example.com";
        User demoUser = userRepository.findByEmail(demoEmail).orElseGet(() -> {
            User customer = new User();
            customer.setName("Alex Morgan");
            customer.setEmail(demoEmail);
            customer.setPhone("9123456789");
            customer.setPassword(passwordEncoder.encode("user123"));
            customer.setRole("ROLE_CUSTOMER");
            customer.setCreatedAt(LocalDateTime.now());
            return userRepository.save(customer);
        });

        if (orderRepository.count() == 0) {
            Optional<Product> p1 = productRepository.findById(1L);
            Optional<Product> p6 = productRepository.findById(6L);
            if (p1.isPresent() && p6.isPresent()) {
                Address address = new Address();
                address.setUser(demoUser);
                address.setCustomerName(demoUser.getName());
                address.setPhone(demoUser.getPhone());
                address.setStreetAddress("42 Palm Avenue, Greenfield");
                address.setCity("Metro City");
                address.setPostalCode("560001");
                address.setNotes("Near City Central Park Gate 2");
                address = addressRepository.save(address);

                Order order = new Order();
                order.setOrderNumber("ORD-1001");
                order.setUser(demoUser);
                order.setCustomerName(demoUser.getName());
                order.setCustomerPhone(demoUser.getPhone());
                order.setOrderType("DELIVERY");
                order.setAddress(address);
                order.setDeliveryAddressText("42 Palm Avenue, Greenfield, Metro City - 560001");
                order.setDeliveryFee(BigDecimal.ZERO);
                order.setTotalAmount(new BigDecimal("320.00"));
                order.setStatus("CONFIRMED");
                order.setPaymentMethod("CASH_ON_DELIVERY");
                order.setSpecialInstructions("Please ring the bell twice");
                order.setCreatedAt(LocalDateTime.now());
                order.setUpdatedAt(LocalDateTime.now());

                OrderItem item1 = new OrderItem();
                item1.setProduct(p1.get());
                item1.setProductName(p1.get().getName());
                item1.setPrice(new BigDecimal("120.00"));
                item1.setQuantity(1);
                item1.setSize("Medium");
                item1.setSugar("Normal");
                item1.setIce("Less");
                item1.setSubtotal(new BigDecimal("120.00"));
                order.addItem(item1);

                OrderItem item2 = new OrderItem();
                item2.setProduct(p6.get());
                item2.setProductName(p6.get().getName());
                item2.setPrice(new BigDecimal("200.00"));
                item2.setQuantity(1);
                item2.setSize("Large");
                item2.setSugar("Normal");
                item2.setIce("Normal");
                item2.setSubtotal(new BigDecimal("200.00"));
                order.addItem(item2);

                orderRepository.save(order);
            }
        }
    }

    private boolean isBcryptHash(String password) {
        return password != null && (password.startsWith("$2a$") || password.startsWith("$2b$") || password.startsWith("$2y$"));
    }
}
