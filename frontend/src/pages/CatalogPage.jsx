import React, { useState, useEffect } from 'react';
import { Filter, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductFilterSidebar } from '../components/product/ProductFilterSidebar';

export const CatalogPage = ({ onNavigate, queryParams = {} }) => {
  const {
    filteredProducts,
    categories,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    resetFilters
  } = useProducts();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Handle URL query parameters if present (e.g. ?category=...)
  useEffect(() => {
    if (queryParams.category) {
      setSelectedCategory(queryParams.category);
    }
    if (queryParams.search) {
      setSearchQuery(queryParams.search);
      // Reset category to 'all' so search is global unless category explicitly provided
      if (!queryParams.category) {
        setSelectedCategory('all');
      }
    }
  }, [queryParams]);

  // Pagination slicing
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const selectedCategoryObj = categories.find(c => c.slug === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      
      {/* Catalog Header Banner */}
      <div className="mb-6 pb-6 border-b border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {searchQuery ? `Search Results: "${searchQuery}"` : selectedCategoryObj ? selectedCategoryObj.name : "All Campus Catalog"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Showing {filteredProducts.length} curated campus items ready for delivery or pickup
            </p>
            {searchQuery && (
              <div className="flex items-center gap-2 mt-2.5">
                <span className="text-xs bg-orange-50 border border-brand-200 text-brand-700 font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  Active Filter: "{searchQuery}"
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      onNavigate('/catalog');
                    }}
                    className="ml-1 p-0.5 hover:bg-brand-200/50 rounded-full text-brand-600 transition"
                    title="Clear search query"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              </div>
            )}
          </div>

          {/* Mobile Filter Button & Sort Controls */}
          <div className="flex items-center gap-3">
            {/* Mobile Filter Trigger Button (< 1024px) */}
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 shadow-sm min-h-[44px]"
            >
              <Filter className="w-4 h-4 text-brand-500" />
              <span>Filters</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm min-h-[44px]">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline text-slate-400">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-transparent font-bold text-slate-800 outline-none cursor-pointer"
              >
                <option value="featured">Featured / Best Match</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Top Rated (Stars)</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Quick Category Tabs with Hollow Box Hover Effect */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100">
          <button
            onClick={() => { setSelectedCategory('all'); setCurrentPage(1); }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-all duration-200 cursor-pointer ${
              selectedCategory === 'all'
                ? 'border-brand-500 bg-brand-50 text-brand-600 shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50/50'
            }`}
          >
            All Menu
          </button>
          {categories.map(cat => {
            const isActive = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => { setSelectedCategory(cat.slug); setCurrentPage(1); }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-brand-500 bg-brand-50 text-brand-600 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50/50'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Active Filter Tags */}
        {(selectedCategory !== 'all' || searchQuery) && (
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-100">
            <span className="text-xs text-slate-400 font-semibold">Active:</span>
            {selectedCategory !== 'all' && (
              <span className="bg-brand-50 text-brand-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 border border-brand-200">
                Category: {selectedCategoryObj?.name || selectedCategory}
                <button onClick={() => setSelectedCategory('all')} className="hover:text-brand-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {searchQuery && (
              <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 border border-slate-200">
                Search: "{searchQuery}"
                <button onClick={() => setSearchQuery('')} className="hover:text-slate-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={resetFilters}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 ml-2"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Main Catalog Layout: Sidebar + Product Grid */}
      <div className="flex gap-8 items-start">
        {/* Desktop Sidebar (>=1024px) */}
        <div className="hidden lg:block">
          <ProductFilterSidebar />
        </div>

        {/* Mobile Slide-over Drawer (<1024px) */}
        <ProductFilterSidebar
          isMobileDrawer={true}
          isOpen={isMobileFilterOpen}
          onClose={() => setIsMobileFilterOpen(false)}
        />

        {/* Right Product Grid & Pagination */}
        <div className="flex-1 min-w-0">
          <ProductGrid
            products={paginatedProducts}
            onNavigate={onNavigate}
            emptyMessage="No items match your active filter criteria."
          />

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">
              <p className="text-xs text-slate-500">
                Showing page <strong className="text-slate-800">{currentPage}</strong> of <strong className="text-slate-800">{totalPages}</strong>
              </p>
              
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition min-h-[44px]"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-xl text-xs font-bold transition min-h-[44px] min-w-[44px] flex items-center justify-center ${
                      currentPage === page
                        ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-white text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition min-h-[44px]"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
