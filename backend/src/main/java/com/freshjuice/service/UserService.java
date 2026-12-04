package com.freshjuice.service;

import com.freshjuice.dto.AuthResponse;
import com.freshjuice.dto.ChangePasswordRequest;
import com.freshjuice.dto.CustomerProfileDto;
import com.freshjuice.dto.CustomerSummaryDto;
import com.freshjuice.dto.LoginRequest;
import com.freshjuice.dto.RegisterRequest;
import com.freshjuice.dto.UpdateProfileRequest;
import com.freshjuice.entity.Order;
import com.freshjuice.entity.User;
import com.freshjuice.repository.OrderRepository;
import com.freshjuice.repository.UserRepository;
import com.freshjuice.security.JwtService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public UserService(UserRepository userRepository,
                       OrderRepository orderRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtService jwtService) {
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    public AuthResponse login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword())
        );

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Account not found."));

        String token = jwtService.generateToken(user);
        return new AuthResponse(true, "Login successful", user.getId(), user.getName(),
                user.getEmail(), user.getPhone(), user.getRole(), token);
    }

    public AuthResponse adminLogin(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword())
        );

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Account not found."));

        if (!isAdmin(user)) {
            throw new AccessDeniedException("Access denied. Only owner administrators can sign in to the admin portal.");
        }

        String token = jwtService.generateToken(user);
        return new AuthResponse(true, "Admin login successful", user.getId(), user.getName(),
                user.getEmail(), user.getPhone(), user.getRole(), token);
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (request.getConfirmPassword() != null && !request.getPassword().equals(request.getConfirmPassword())) {
            return AuthResponse.failure("Passwords do not match.");
        }

        String email = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            return AuthResponse.failure("An account with this email already exists. Please sign in.");
        }

        User newUser = new User();
        newUser.setName(request.getName().trim());
        newUser.setEmail(email);
        newUser.setPhone(request.getPhone().trim());
        newUser.setPassword(passwordEncoder.encode(request.getPassword()));
        // Never allow self-registration as ADMIN
        newUser.setRole("ROLE_CUSTOMER");
        newUser.setCreatedAt(LocalDateTime.now());

        User saved = userRepository.save(newUser);
        String token = jwtService.generateToken(saved);
        return new AuthResponse(true, "Account created successfully", saved.getId(),
                saved.getName(), saved.getEmail(), saved.getPhone(), saved.getRole(), token);
    }

    public User getCurrentUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new AccessDeniedException("Authentication required.");
        }
        String email = authentication.getName().trim().toLowerCase();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Authenticated user record not found."));
    }

    public CustomerProfileDto getCustomerProfile(Authentication authentication) {
        User user = getCurrentUser(authentication);
        long orderCount = orderRepository.countByUserId(user.getId());
        return new CustomerProfileDto(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.getCreatedAt(),
                orderCount
        );
    }

    @Transactional
    public CustomerProfileDto updateCustomerProfile(Authentication authentication, UpdateProfileRequest request) {
        User user = getCurrentUser(authentication);
        user.setName(request.getName().trim());
        user.setPhone(request.getPhone().trim());
        User saved = userRepository.save(user);
        long orderCount = orderRepository.countByUserId(saved.getId());
        return new CustomerProfileDto(
                saved.getId(),
                saved.getName(),
                saved.getEmail(),
                saved.getPhone(),
                saved.getRole(),
                saved.getCreatedAt(),
                orderCount
        );
    }

    @Transactional
    public void changePassword(Authentication authentication, ChangePasswordRequest request) {
        User user = getCurrentUser(authentication);
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect.");
        }
        if (request.getConfirmPassword() != null && !request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new IllegalArgumentException("New passwords do not match.");
        }
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    public List<CustomerSummaryDto> getAllCustomersForAdmin() {
        List<User> customers = userRepository.findByRoleOrderByCreatedAtDesc("ROLE_CUSTOMER");
        return customers.stream().map(customer -> {
            List<Order> customerOrders = orderRepository.findByUserIdOrderByCreatedAtDesc(customer.getId());
            BigDecimal totalSpent = customerOrders.stream()
                    .filter(o -> !"CANCELLED".equalsIgnoreCase(o.getStatus()))
                    .map(o -> o.getTotalAmount() != null ? o.getTotalAmount() : BigDecimal.ZERO)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            return new CustomerSummaryDto(
                    customer.getId(),
                    customer.getName(),
                    customer.getEmail(),
                    customer.getPhone(),
                    customer.getRole(),
                    customer.getCreatedAt(),
                    customerOrders.size(),
                    totalSpent
            );
        }).toList();
    }

    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }

    public static boolean isAdmin(User user) {
        return user != null && ("ROLE_ADMIN".equalsIgnoreCase(user.getRole()) || "ADMIN".equalsIgnoreCase(user.getRole()));
    }
}
