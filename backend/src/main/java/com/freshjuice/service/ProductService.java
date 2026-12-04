package com.freshjuice.service;

import com.freshjuice.dto.ProductDto;
import com.freshjuice.entity.Category;
import com.freshjuice.entity.Product;
import com.freshjuice.repository.CategoryRepository;
import com.freshjuice.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<Product> getAllAvailableProducts() {
        return productRepository.findByIsAvailableTrue();
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryIdAndIsAvailableTrue(categoryId);
    }

    public List<Product> getPopularProducts() {
        return productRepository.findByIsPopularTrueAndIsAvailableTrue();
    }

    public List<Product> getBestSellers() {
        return productRepository.findByIsBestSellerTrueAndIsAvailableTrue();
    }

    public List<Product> searchProducts(String query) {
        if (query == null || query.trim().isEmpty()) {
            return getAllAvailableProducts();
        }
        return productRepository.findByNameContainingIgnoreCaseAndIsAvailableTrue(query.trim());
    }

    public Product createProduct(ProductDto dto) {
        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new IllegalArgumentException("Category not found with ID: " + dto.getCategoryId()));

        Product product = new Product();
        product.setCategory(category);
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setImageUrl(dto.getImageUrl());
        product.setIsAvailable(dto.getIsAvailable() != null ? dto.getIsAvailable() : true);
        product.setIsCustomizable(dto.getIsCustomizable() != null ? dto.getIsCustomizable() : true);
        product.setIsPopular(dto.getIsPopular() != null ? dto.getIsPopular() : false);
        product.setIsBestSeller(dto.getIsBestSeller() != null ? dto.getIsBestSeller() : false);

        return productRepository.save(product);
    }

    public Product updateProduct(Long id, ProductDto dto) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with ID: " + id));

        if (dto.getCategoryId() != null) {
            Category category = categoryRepository.findById(dto.getCategoryId())
                    .orElseThrow(() -> new IllegalArgumentException("Category not found with ID: " + dto.getCategoryId()));
            product.setCategory(category);
        }

        if (dto.getName() != null) product.setName(dto.getName());
        if (dto.getDescription() != null) product.setDescription(dto.getDescription());
        if (dto.getPrice() != null) product.setPrice(dto.getPrice());
        if (dto.getImageUrl() != null) product.setImageUrl(dto.getImageUrl());
        if (dto.getIsAvailable() != null) product.setIsAvailable(dto.getIsAvailable());
        if (dto.getIsCustomizable() != null) product.setIsCustomizable(dto.getIsCustomizable());
        if (dto.getIsPopular() != null) product.setIsPopular(dto.getIsPopular());
        if (dto.getIsBestSeller() != null) product.setIsBestSeller(dto.getIsBestSeller());

        return productRepository.save(product);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    public Product toggleAvailability(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with ID: " + id));
        product.setIsAvailable(!product.getIsAvailable());
        return productRepository.save(product);
    }

    public Product updatePrice(Long id, BigDecimal newPrice) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with ID: " + id));
        product.setPrice(newPrice);
        return productRepository.save(product);
    }
}
