package com.freshjuice;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.freshjuice.entity.User;
import com.freshjuice.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class AuthAndOrderSecurityTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @Test
    void publicMenuEndpointsRemainAccessible() throws Exception {
        mockMvc.perform(get("/api/categories"))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk());
    }

    @Test
    void adminEndpointsRejectUnauthenticatedAndCustomers() throws Exception {
        mockMvc.perform(get("/api/admin/customers"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/admin/dashboard/stats"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/admin/orders"))
                .andExpect(status().isUnauthorized());

        // Login as seeded customer Alex Morgan
        String customerToken = loginAndGetToken("/api/auth/login", "alex@example.com", "user123");

        mockMvc.perform(get("/api/admin/customers")
                        .header("Authorization", "Bearer " + customerToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/dashboard/stats")
                        .header("Authorization", "Bearer " + customerToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/orders")
                        .header("Authorization", "Bearer " + customerToken))
                .andExpect(status().isForbidden());

        // Customer cannot log into admin endpoint
        mockMvc.perform(post("/api/admin/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"alex@example.com\",\"password\":\"user123\"}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void customerRegistrationLoginCheckoutIsolationAndAdminFlow() throws Exception {
        // 1. Register new customer (even if malicious JSON tries to pass role=ROLE_ADMIN, backend ignores it)
        String registerJson = """
                {
                  "name": "Priya Sharma",
                  "email": "priya@example.com",
                  "phone": "9988776655",
                  "password": "password123",
                  "confirmPassword": "password123",
                  "role": "ROLE_ADMIN"
                }
                """;

        MvcResult regResult = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(registerJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.role").value("ROLE_CUSTOMER"))
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andReturn();

        JsonNode regNode = objectMapper.readTree(regResult.getResponse().getContentAsString());
        String priyaToken = regNode.get("token").asText();
        Long priyaId = regNode.get("id").asLong();

        // Verify BCrypt hashed password in DB
        User savedPriya = userRepository.findByEmail("priya@example.com").orElseThrow();
        assertThat(savedPriya.getPassword()).startsWith("$2");
        assertThat(savedPriya.getRole()).isEqualTo("ROLE_CUSTOMER");

        // 2. Duplicate email registration rejected
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(registerJson))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));

        // 3. Get customer profile
        mockMvc.perform(get("/api/customers/me")
                        .header("Authorization", "Bearer " + priyaToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("priya@example.com"))
                .andExpect(jsonPath("$.name").value("Priya Sharma"))
                .andExpect(jsonPath("$.password").doesNotExist());

        // 4. Unauthenticated checkout is rejected
        String orderJson = """
                {
                  "customerName": "Priya Sharma",
                  "customerPhone": "9988776655",
                  "orderType": "DELIVERY",
                  "streetAddress": "12 Citrus Lane",
                  "city": "Metro City",
                  "postalCode": "560002",
                  "paymentMethod": "CASH_ON_DELIVERY",
                  "items": [
                    { "productId": 1, "quantity": 2, "size": "Medium", "sugar": "Normal", "ice": "Normal" }
                  ]
                }
                """;

        mockMvc.perform(post("/api/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(orderJson))
                .andExpect(status().isUnauthorized());

        // 5. Authenticated checkout succeeds and associates order with Priya
        MvcResult orderResult = mockMvc.perform(post("/api/orders")
                        .header("Authorization", "Bearer " + priyaToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(orderJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.orderNumber").isNotEmpty())
                .andExpect(jsonPath("$.user.id").value(priyaId))
                .andExpect(jsonPath("$.totalAmount").value(260.00))
                .andReturn();

        JsonNode orderNode = objectMapper.readTree(orderResult.getResponse().getContentAsString());
        Long priyaOrderId = orderNode.get("id").asLong();

        // 6. Priya sees her own order on /api/orders/my-orders
        mockMvc.perform(get("/api/orders/my-orders")
                        .header("Authorization", "Bearer " + priyaToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(priyaOrderId));

        // 7. Another customer (Alex) CANNOT view Priya's order
        String alexToken = loginAndGetToken("/api/auth/login", "alex@example.com", "user123");
        mockMvc.perform(get("/api/orders/" + priyaOrderId)
                        .header("Authorization", "Bearer " + alexToken))
                .andExpect(status().isForbidden());

        // 8. Admin login succeeds and admin can view customers, stats, orders, and update status
        String adminToken = loginAndGetToken("/api/admin/auth/login", "admin@freshjuice.com", "admin123");

        mockMvc.perform(get("/api/admin/customers")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.email == 'priya@example.com')]").exists());

        mockMvc.perform(get("/api/admin/dashboard/stats")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalCustomers").isNumber())
                .andExpect(jsonPath("$.totalProducts").value(23))
                .andExpect(jsonPath("$.totalOrders").isNumber())
                .andExpect(jsonPath("$.totalRevenue").isNumber());

        mockMvc.perform(put("/api/admin/orders/" + priyaOrderId + "/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"CONFIRMED\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CONFIRMED"));
    }

    private String loginAndGetToken(String endpoint, String email, String password) throws Exception {
        String body = String.format("{\"email\":\"%s\",\"password\":\"%s\"}", email, password);
        MvcResult result = mockMvc.perform(post(endpoint)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andReturn();
        return objectMapper.readTree(result.getResponse().getContentAsString()).get("token").asText();
    }
}
