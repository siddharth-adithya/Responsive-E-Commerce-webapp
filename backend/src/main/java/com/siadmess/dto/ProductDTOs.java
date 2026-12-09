package com.siadmess.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.List;

public class ProductDTOs {

    public static class ProductCreateUpdateRequest {
        @NotBlank(message = "Title is required")
        private String title;

        private String slug;
        private String brand;
        private String description;

        @NotNull(message = "Price is required")
        private BigDecimal price;

        private BigDecimal compareAtPrice;
        private Long categoryId;
        private Integer stockQuantity = 10;
        private Boolean inStock = true;
        private Boolean featured = false;
        private Boolean trending = false;
        private Boolean newArrival = false;
        private List<String> imageUrls;

        public ProductCreateUpdateRequest() {}

        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }

        public String getSlug() { return slug; }
        public void setSlug(String slug) { this.slug = slug; }

        public String getBrand() { return brand; }
        public void setBrand(String brand) { this.brand = brand; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }

        public BigDecimal getPrice() { return price; }
        public void setPrice(BigDecimal price) { this.price = price; }

        public BigDecimal getCompareAtPrice() { return compareAtPrice; }
        public void setCompareAtPrice(BigDecimal compareAtPrice) { this.compareAtPrice = compareAtPrice; }

        public Long getCategoryId() { return categoryId; }
        public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }

        public Integer getStockQuantity() { return stockQuantity; }
        public void setStockQuantity(Integer stockQuantity) { this.stockQuantity = stockQuantity; }

        public Boolean getInStock() { return inStock; }
        public void setInStock(Boolean inStock) { this.inStock = inStock; }

        public Boolean getFeatured() { return featured; }
        public void setFeatured(Boolean featured) { this.featured = featured; }

        public Boolean getTrending() { return trending; }
        public void setTrending(Boolean trending) { this.trending = trending; }

        public Boolean getNewArrival() { return newArrival; }
        public void setNewArrival(Boolean newArrival) { this.newArrival = newArrival; }

        public List<String> getImageUrls() { return imageUrls; }
        public void setImageUrls(List<String> imageUrls) { this.imageUrls = imageUrls; }
    }
}
