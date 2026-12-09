import React from 'react';
import { Filter, X, RotateCcw, Check, Star } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { formatCurrency } from '../../utils/formatters';

export const ProductFilterSidebar = ({ isMobileDrawer = false, isOpen = false, onClose }) => {
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    inStockOnly,
    setInStockOnly,
    minRating,
    setMinRating,
    resetFilters
  } = useProducts();

  const filterContent = (
    <div className="space-y-6">
      {/* Header for Filter sidebar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-500" />
          <h3 className="font-extrabold text-slate-900 text-base">Filter Catalog</h3>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs text-brand-600 hover:text-brand-700 font-bold flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Categories</h4>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition flex items-center justify-between ${
              selectedCategory === 'all'
                ? 'bg-brand-500 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span>All Categories</span>
            {selectedCategory === 'all' && <Check className="w-4 h-4" />}
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition flex items-center justify-between ${
                selectedCategory === cat.slug
                  ? 'bg-brand-500 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span className="truncate">{cat.name}</span>
              {selectedCategory === cat.slug && <Check className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Max Price</h4>
          <span className="text-sm font-black text-brand-600">{formatCurrency(priceRange[1])}</span>
        </div>
        <input
          type="range"
          min="80"
          max="1200"
          step="20"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
          className="w-full accent-brand-500 h-2 bg-slate-200 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 font-medium mt-1">
          <span>₹80</span>
          <span>₹1,200</span>
        </div>
      </div>

      {/* In Stock Availability */}
      <div className="pt-2 border-t border-slate-100">
        <label className="flex items-center justify-between cursor-pointer py-1">
          <span className="text-sm font-bold text-slate-700">In Stock Ready Now</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 accent-brand-500 rounded cursor-pointer"
          />
        </label>
      </div>

      {/* Minimum Rating */}
      <div className="pt-2 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Customer Rating</h4>
        <div className="flex flex-wrap gap-1.5">
          {[0, 4, 4.5, 4.8].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => setMinRating(rating)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                minRating === rating
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {rating === 0 ? (
                'All'
              ) : (
                <>
                  <span>{rating}+</span>
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // Mobile Slide-over Drawer
  if (isMobileDrawer) {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 z-50 overflow-hidden lg:hidden animate-fade-in">
        <div onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        <div className="absolute inset-y-0 left-0 max-w-xs w-full bg-white shadow-2xl p-5 flex flex-col justify-between overflow-y-auto animate-slide-up">
          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="font-extrabold text-base text-slate-900">Filters</span>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-700 min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterContent}
          </div>
          <button
            onClick={onClose}
            className="w-full mt-6 py-3 bg-brand-500 text-white rounded-xl font-bold text-sm shadow-md"
          >
            Apply Filters
          </button>
        </div>
      </div>
    );
  }

  // Persistent Desktop Sidebar
  return (
    <aside className="w-64 bg-white rounded-2xl border border-slate-100 p-5 shadow-soft h-fit sticky top-24">
      {filterContent}
    </aside>
  );
};
