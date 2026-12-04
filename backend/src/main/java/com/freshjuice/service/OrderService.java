package com.freshjuice.service;

import com.freshjuice.dto.DashboardStatsDto;
import com.freshjuice.dto.OrderItemDto;
import com.freshjuice.dto.OrderRequest;
import com.freshjuice.entity.Address;
import com.freshjuice.entity.Order;
import com.freshjuice.entity.OrderItem;
import com.freshjuice.entity.Product;
import com.freshjuice.entity.User;
import com.freshjuice.repository.AddressRepository;
import com.freshjuice.repository.CategoryRepository;
import com.freshjuice.repository.OrderRepository;
import com.freshjuice.repository.ProductRepository;
import com.freshjuice.repository.UserRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Random;
import java.util.Set;

@Service
public class OrderService {

    private static final Set<String> ALLOWED_STATUSES = Set.of(
            "NEW",
            "PENDING",
            "CONFIRMED",
            "PREPARING",
            "READY",
            "OUT_FOR_DELIVERY",
            "DELIVERED",
            "CANCELLED"
    );

    private static final BigDecimal FREE_DELIVERY_THRESHOLD = new BigDecimal("250.00");
    private static final BigDecimal FLAT_DELIVERY_FEE = new BigDecimal("20.00");

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final CategoryRepository categoryRepository;

    public OrderService(OrderRepository orderRepository,
                        ProductRepository productRepository,
                        UserRepository userRepository,
                        AddressRepository addressRepository,
                        CategoryRepository categoryRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.addressRepository = addressRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional
    public Order createOrder(OrderRequest request, User authenticatedUser) {
        if (authenticatedUser == null) {
            throw new AccessDeniedException("Please sign in to place an order.");
        }

        Order order = new Order();

        // Generate friendly unique order number: FJ-XXXX-XXX
        String orderNum = "FJ-" + (1000 + new Random().nextInt(9000)) + "-" + (System.currentTimeMillis() % 1000);
        order.setOrderNumber(orderNum);
        order.setUser(authenticatedUser);
        order.setCustomerName(request.getCustomerName().trim());
        order.setCustomerPhone(request.getCustomerPhone().trim());
        order.setOrderType(request.getOrderType() != null ? request.getOrderType().toUpperCase() : "DELIVERY");
        order.setPaymentMethod(request.getPaymentMethod() != null ? request.getPaymentMethod() : "CASH_ON_DELIVERY");
        order.setSpecialInstructions(request.getSpecialInstructions());
        order.setStatus("NEW");
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());

        BigDecimal itemsTotal = BigDecimal.ZERO;

        for (OrderItemDto itemDto : request.getItems()) {
            Product product = productRepository.findById(itemDto.getProductId())
                    .orElseThrow(() -> new IllegalArgumentException("Product not found with ID: " + itemDto.getProductId()));

            if (!Boolean.TRUE.equals(product.getIsAvailable())) {
                throw new IllegalArgumentException("Product \"" + product.getName() + "\" is currently sold out.");
            }

            OrderItem item = new OrderItem();
            item.setProduct(product);
            item.setProductName(product.getName());
            item.setQuantity(itemDto.getQuantity() != null && itemDto.getQuantity() > 0 ? itemDto.getQuantity() : 1);
            item.setSize(itemDto.getSize() != null ? itemDto.getSize() : "Medium");
            item.setSugar(itemDto.getSugar() != null ? itemDto.getSugar() : "Normal");
            item.setIce(itemDto.getIce() != null ? itemDto.getIce() : "Normal");

            // Size pricing adjustment if Large (+20) or Small (-10)
            BigDecimal unitPrice = product.getPrice();
            if ("Large".equalsIgnoreCase(item.getSize())) {
                unitPrice = unitPrice.add(new BigDecimal("20.00"));
            } else if ("Small".equalsIgnoreCase(item.getSize()) && unitPrice.compareTo(new BigDecimal("30.00")) > 0) {
                unitPrice = unitPrice.subtract(new BigDecimal("10.00"));
            }
            item.setPrice(unitPrice);

            BigDecimal subtotal = unitPrice.multiply(BigDecimal.valueOf(item.getQuantity()));
            item.setSubtotal(subtotal);

            itemsTotal = itemsTotal.add(subtotal);
            order.addItem(item);
        }

        // Handle delivery address & delivery fee
        if ("DELIVERY".equalsIgnoreCase(order.getOrderType())) {
            if (request.getStreetAddress() == null || request.getStreetAddress().isBlank()) {
                throw new IllegalArgumentException("Delivery street address is required.");
            }
            StringBuilder addrText = new StringBuilder(request.getStreetAddress().trim());
            if (request.getCity() != null && !request.getCity().isBlank()) {
                addrText.append(", ").append(request.getCity().trim());
            }
            if (request.getPostalCode() != null && !request.getPostalCode().isBlank()) {
                addrText.append(" - ").append(request.getPostalCode().trim());
            }
            order.setDeliveryAddressText(addrText.toString());

            Address address = new Address();
            address.setCustomerName(order.getCustomerName());
            address.setPhone(order.getCustomerPhone());
            address.setStreetAddress(request.getStreetAddress().trim());
            address.setCity(request.getCity() != null && !request.getCity().isBlank() ? request.getCity().trim() : "Metro City");
            address.setPostalCode(request.getPostalCode());
            address.setNotes(request.getAddressNotes());
            address.setUser(authenticatedUser);
            address = addressRepository.save(address);
            order.setAddress(address);

            BigDecimal fee = itemsTotal.compareTo(FREE_DELIVERY_THRESHOLD) >= 0 ? BigDecimal.ZERO : FLAT_DELIVERY_FEE;
            order.setDeliveryFee(fee);
        } else {
            order.setDeliveryFee(BigDecimal.ZERO);
            order.setDeliveryAddressText("Store Pickup");
        }

        order.setTotalAmount(itemsTotal.add(order.getDeliveryFee()));
        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Order> getOrdersByStatus(String status) {
        return orderRepository.findByStatusOrderByCreatedAtDesc(status.trim().toUpperCase());
    }

    public List<Order> getMyOrders(User currentUser) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(currentUser.getId());
    }

    public Optional<Order> getOrderByIdAuthorized(Long id, User currentUser) {
        Optional<Order> orderOpt = orderRepository.findById(id);
        orderOpt.ifPresent(order -> assertOrderAccess(order, currentUser));
        return orderOpt;
    }

    public Optional<Order> getOrderByNumberAuthorized(String orderNumber, User currentUser) {
        Optional<Order> orderOpt = orderRepository.findByOrderNumber(orderNumber.trim());
        orderOpt.ifPresent(order -> assertOrderAccess(order, currentUser));
        return orderOpt;
    }

    public List<Order> getOrdersByPhoneAuthorized(String phone, User currentUser) {
        String cleanPhone = phone.trim();
        if (UserService.isAdmin(currentUser)) {
            return orderRepository.findByCustomerPhoneOrderByCreatedAtDesc(cleanPhone);
        }
        if (!cleanPhone.equals(currentUser.getPhone())) {
            throw new AccessDeniedException("You can only view orders placed under your own account.");
        }
        return orderRepository.findByUserIdOrderByCreatedAtDesc(currentUser.getId()).stream()
                .filter(o -> cleanPhone.equals(o.getCustomerPhone()))
                .toList();
    }

    public List<Order> getOrdersByUserIdAuthorized(Long userId, User currentUser) {
        if (!UserService.isAdmin(currentUser) && !userId.equals(currentUser.getId())) {
            throw new AccessDeniedException("You can only view your own orders.");
        }
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Order> getCustomerOrdersForAdmin(Long customerId) {
        if (!userRepository.existsById(customerId)) {
            throw new IllegalArgumentException("Customer not found with ID: " + customerId);
        }
        return orderRepository.findByUserIdOrderByCreatedAtDesc(customerId);
    }

    @Transactional
    public Order updateOrderStatus(Long orderId, String newStatus) {
        if (newStatus == null || newStatus.trim().isEmpty()) {
            throw new IllegalArgumentException("Order status cannot be empty.");
        }
        String normalized = newStatus.trim().toUpperCase();
        if (!ALLOWED_STATUSES.contains(normalized)) {
            throw new IllegalArgumentException("Invalid order status: " + normalized);
        }
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found with ID: " + orderId));
        order.setStatus(normalized);
        order.setUpdatedAt(LocalDateTime.now());
        return orderRepository.save(order);
    }

    public DashboardStatsDto getDashboardStats() {
        List<Product> products = productRepository.findAll();
        List<Order> orders = orderRepository.findAll();

        DashboardStatsDto stats = new DashboardStatsDto();
        stats.setTotalCustomers(userRepository.countByRole("ROLE_CUSTOMER"));
        stats.setTotalProducts(products.size());
        stats.setAvailableProducts(products.stream().filter(p -> Boolean.TRUE.equals(p.getIsAvailable())).count());
        stats.setSoldOutProducts(products.stream().filter(p -> !Boolean.TRUE.equals(p.getIsAvailable())).count());
        stats.setTotalCategories(categoryRepository.count());
        stats.setTotalOrders(orders.size());
        stats.setNewOrders(orders.stream().filter(o -> "NEW".equalsIgnoreCase(o.getStatus()) || "PENDING".equalsIgnoreCase(o.getStatus())).count());
        stats.setPreparingOrders(orders.stream().filter(o -> "PREPARING".equalsIgnoreCase(o.getStatus()) || "CONFIRMED".equalsIgnoreCase(o.getStatus())).count());
        stats.setCompletedOrders(orders.stream().filter(o -> "DELIVERED".equalsIgnoreCase(o.getStatus())).count());
        stats.setCancelledOrders(orders.stream().filter(o -> "CANCELLED".equalsIgnoreCase(o.getStatus())).count());
        stats.setPendingOrders(orders.stream().filter(o ->
                !"DELIVERED".equalsIgnoreCase(o.getStatus()) && !"CANCELLED".equalsIgnoreCase(o.getStatus())
        ).count());

        BigDecimal totalRevenue = orders.stream()
                .filter(o -> !"CANCELLED".equalsIgnoreCase(o.getStatus()))
                .map(o -> o.getTotalAmount() != null ? o.getTotalAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        stats.setTotalRevenue(totalRevenue);

        return stats;
    }

    private void assertOrderAccess(Order order, User currentUser) {
        if (UserService.isAdmin(currentUser)) {
            return;
        }
        if (order.getUser() == null || !order.getUser().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("Access denied. You can only view your own orders.");
        }
    }
}
