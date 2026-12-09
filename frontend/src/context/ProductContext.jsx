import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from '../services/mockData';

const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [categories, setCategories] = useState(MOCK_CATEGORIES);
  const [isLoading, setIsLoading] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 1200]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);

  const refreshProducts = async () => {
    setIsLoading(true);
    try {
      const [cats, prods] = await Promise.all([
        apiService.getCategories(),
        apiService.getProducts()
      ]);
      if (cats && cats.length) setCategories(cats);
      if (prods && prods.length) setProducts(prods);
    } catch (err) {
      console.warn("Using fallback mock dataset", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch from API on mount
  useEffect(() => {
    refreshProducts();
  }, []);

  // Filtered & Sorted products calculation
  const filteredProducts = React.useMemo(() => {
    return products.filter(product => {
      // Category filter (supports 'bags' and legacy 'studio-merch-and-essentials' alias)
      if (selectedCategory && selectedCategory !== 'all') {
        const matchSlug = product.categorySlug === selectedCategory ||
          product.category?.slug === selectedCategory ||
          (selectedCategory === 'bags' && (product.categorySlug === 'studio-merch-and-essentials' || product.categorySlug === 'bags')) ||
          (selectedCategory === 'studio-merch-and-essentials' && (product.categorySlug === 'bags' || product.categorySlug === 'studio-merch-and-essentials'));
        const matchId = String(product.categoryId) === String(selectedCategory) ||
          String(product.category?.id) === String(selectedCategory);
        
        // If an active search query is entered, prioritize searching all products unless explicitly filtered
        if (!matchSlug && !matchId && !searchQuery.trim()) return false;
      }

      // Global Search filter across Title, Description, Brand, Category & Tags
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const titleMatch = product.title?.toLowerCase().includes(query);
        const descMatch = product.description?.toLowerCase().includes(query);
        const brandMatch = product.brand?.toLowerCase().includes(query);
        const catMatch = product.categoryName?.toLowerCase().includes(query) || product.categorySlug?.toLowerCase().includes(query);
        if (!titleMatch && !descMatch && !brandMatch && !catMatch) return false;
      }

      // Price filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }

      // In stock filter
      if (inStockOnly && !product.inStock) {
        return false;
      }

      // Rating filter
      if (minRating > 0 && (product.rating || 0) < minRating) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'newest') return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
      // Default: featured or trending
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [products, selectedCategory, searchQuery, priceRange, inStockOnly, minRating, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setPriceRange([0, 1200]);
    setInStockOnly(false);
    setMinRating(0);
  };

  return (
    <ProductContext.Provider value={{
      products,
      setProducts,
      refreshProducts,
      categories,
      filteredProducts,
      isLoading,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      sortBy,
      setSortBy,
      priceRange,
      setPriceRange,
      inStockOnly,
      setInStockOnly,
      minRating,
      setMinRating,
      resetFilters
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
