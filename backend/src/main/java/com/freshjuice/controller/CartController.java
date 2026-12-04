package com.freshjuice.controller;

import com.freshjuice.dto.OrderItemDto;
import com.freshjuice.entity.CartItem;
import com.freshjuice.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping("/{sessionId}")
    public ResponseEntity<List<CartItem>> getCart(@PathVariable String sessionId) {
        return ResponseEntity.ok(cartService.getCartBySessionId(sessionId));
    }

    @PostMapping("/{sessionId}")
    public ResponseEntity<CartItem> addToCart(@PathVariable String sessionId, @RequestBody OrderItemDto dto) {
        CartItem item = cartService.addToCart(
                sessionId,
                dto.getProductId(),
                dto.getQuantity() != null ? dto.getQuantity() : 1,
                dto.getSize() != null ? dto.getSize() : "Medium",
                dto.getSugar() != null ? dto.getSugar() : "Normal",
                dto.getIce() != null ? dto.getIce() : "Normal"
        );
        return ResponseEntity.ok(item);
    }

    @PutMapping("/items/{itemId}")
    public ResponseEntity<CartItem> updateQuantity(@PathVariable Long itemId, @RequestParam int quantity) {
        CartItem updated = cartService.updateQuantity(itemId, quantity);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<Void> removeItem(@PathVariable Long itemId) {
        cartService.removeCartItem(itemId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{sessionId}")
    public ResponseEntity<Void> clearCart(@PathVariable String sessionId) {
        cartService.clearCart(sessionId);
        return ResponseEntity.noContent().build();
    }
}
