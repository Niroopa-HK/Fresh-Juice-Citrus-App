package com.freshjuice.controller;

import com.freshjuice.dto.ChangePasswordRequest;
import com.freshjuice.dto.CustomerProfileDto;
import com.freshjuice.dto.UpdateProfileRequest;
import com.freshjuice.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin
public class CustomerController {

    private final UserService userService;

    public CustomerController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<CustomerProfileDto> getMyProfile(Authentication authentication) {
        return ResponseEntity.ok(userService.getCustomerProfile(authentication));
    }

    @PutMapping("/me")
    public ResponseEntity<CustomerProfileDto> updateMyProfile(
            Authentication authentication,
            @Valid @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(userService.updateCustomerProfile(authentication, request));
    }

    @PutMapping("/me/password")
    public ResponseEntity<Map<String, Object>> changePassword(
            Authentication authentication,
            @Valid @RequestBody ChangePasswordRequest request) {
        userService.changePassword(authentication, request);
        return ResponseEntity.ok(Map.of("success", true, "message", "Password updated successfully."));
    }
}
