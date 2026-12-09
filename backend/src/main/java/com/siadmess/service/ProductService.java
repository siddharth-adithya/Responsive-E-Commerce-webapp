package com.siadmess.service;

import com.siadmess.dto.ProductDTOs.ProductCreateUpdateRequest;
import com.siadmess.model.Category;
import com.siadmess.model.Product;
import com.siadmess.repository.CategoryRepository;
import com.siadmess.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    public Page<Product> getProducts(
            Long categoryId,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Boolean inStock,
            String search,
            String sortBy,
            int page,
            int size
    ) {
        Sort sort = Sort.by(Sort.Direction.DESC, "id");
        if (sortBy != null) {
            switch (sortBy.toLowerCase(Locale.ROOT)) {
                case "price_asc":
                    sort = Sort.by(Sort.Direction.ASC, "price");
                    break;
                case "price_desc":
                    sort = Sort.by(Sort.Direction.DESC, "price");
                    break;
                case "rating":
                    sort = Sort.by(Sort.Direction.DESC, "rating");
                    break;
                case "newest":
                    sort = Sort.by(Sort.Direction.DESC, "createdAt");
                    break;
                default:
                    sort = Sort.by(Sort.Direction.DESC, "id");
            }
        }

        Pageable pageable = PageRequest.of(page, size, sort);
        return productRepository.filterProducts(categoryId, minPrice, maxPrice, inStock, search, pageable);
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }

    public Product getProductBySlug(String slug) {
        return productRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Product not found with slug: " + slug));
    }

    public List<Product> getFeaturedProducts() {
        return productRepository.findByFeaturedTrue();
    }

    public List<Product> getTrendingProducts() {
        return productRepository.findByTrendingTrue();
    }

    public List<Product> getNewArrivalProducts() {
        return productRepository.findByNewArrivalTrue();
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    @Transactional
    public Product createProduct(ProductCreateUpdateRequest request) {
        Category category = null;
        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found with id: " + request.getCategoryId()));
        }

        Product product = new Product();
        mapRequestToProduct(request, product, category);
        return productRepository.save(product);
    }

    @Transactional
    public Product updateProduct(Long id, ProductCreateUpdateRequest request) {
        Product product = getProductById(id);

        Category category = product.getCategory();
        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found with id: " + request.getCategoryId()));
        }

        mapRequestToProduct(request, product, category);
        return productRepository.save(product);
    }

    @Transactional
    public void deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    private void mapRequestToProduct(ProductCreateUpdateRequest req, Product p, Category category) {
        p.setTitle(req.getTitle());
        if (req.getSlug() != null && !req.getSlug().isBlank()) {
            p.setSlug(req.getSlug());
        } else {
            p.setSlug(req.getTitle().toLowerCase().replaceAll("[^a-z0-9]+", "-") + "-" + System.currentTimeMillis() % 10000);
        }
        p.setBrand(req.getBrand());
        p.setDescription(req.getDescription());
        p.setPrice(req.getPrice());
        p.setCompareAtPrice(req.getCompareAtPrice());
        p.setCategory(category);
        p.setStockQuantity(req.getStockQuantity());
        p.setInStock(req.getStockQuantity() != null && req.getStockQuantity() > 0);
        p.setFeatured(Boolean.TRUE.equals(req.getFeatured()));
        p.setTrending(Boolean.TRUE.equals(req.getTrending()));
        p.setNewArrival(Boolean.TRUE.equals(req.getNewArrival()));

        if (req.getImageUrls() != null && !req.getImageUrls().isEmpty()) {
            p.setImageUrls(req.getImageUrls());
        }
    }
}
