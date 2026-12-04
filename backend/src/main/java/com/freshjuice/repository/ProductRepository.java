package com.freshjuice.repository;

import com.freshjuice.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryIdAndIsAvailableTrue(Long categoryId);
    List<Product> findByCategoryId(Long categoryId);
    List<Product> findByIsAvailableTrue();
    List<Product> findByIsPopularTrueAndIsAvailableTrue();
    List<Product> findByIsBestSellerTrueAndIsAvailableTrue();
    List<Product> findByNameContainingIgnoreCaseAndIsAvailableTrue(String query);
}
