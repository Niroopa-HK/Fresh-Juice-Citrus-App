package com.freshjuice.service;

import com.freshjuice.entity.CartItem;
import com.freshjuice.entity.Product;
import com.freshjuice.repository.CartItemRepository;
import com.freshjuice.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;

    public CartService(CartItemRepository cartItemRepository, ProductRepository productRepository) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
    }

    public List<CartItem> getCartBySessionId(String sessionId) {
        return cartItemRepository.findBySessionId(sessionId);
    }

    public CartItem addToCart(String sessionId, Long productId, int quantity, String size, String sugar, String ice) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new IllegalArgumentException("Product not found: " + productId));

        List<CartItem> existing = cartItemRepository.findBySessionId(sessionId);
        for (CartItem item : existing) {
            if (item.getProduct().getId().equals(productId)
                    && String.valueOf(item.getSize()).equalsIgnoreCase(size)
                    && String.valueOf(item.getSugar()).equalsIgnoreCase(sugar)
                    && String.valueOf(item.getIce()).equalsIgnoreCase(ice)) {
                item.setQuantity(item.getQuantity() + quantity);
                return cartItemRepository.save(item);
            }
        }

        CartItem newItem = new CartItem();
        newItem.setSessionId(sessionId);
        newItem.setProduct(product);
        newItem.setQuantity(quantity > 0 ? quantity : 1);
        newItem.setSize(size != null ? size : "Medium");
        newItem.setSugar(sugar != null ? sugar : "Normal");
        newItem.setIce(ice != null ? ice : "Normal");

        return cartItemRepository.save(newItem);
    }

    public CartItem updateQuantity(Long cartItemId, int newQuantity) {
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new IllegalArgumentException("Cart item not found: " + cartItemId));
        if (newQuantity <= 0) {
            cartItemRepository.delete(item);
            return null;
        }
        item.setQuantity(newQuantity);
        return cartItemRepository.save(item);
    }

    public void removeCartItem(Long cartItemId) {
        cartItemRepository.deleteById(cartItemId);
    }

    @Transactional
    public void clearCart(String sessionId) {
        cartItemRepository.deleteBySessionId(sessionId);
    }
}
