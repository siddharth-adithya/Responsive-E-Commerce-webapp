import React, { useState, useRef, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { formatCurrency } from '../../utils/formatters';

export const SearchAutocomplete = ({ onSelectProduct, onSearchSubmit, placeholder = "Search meal boxes, cold brews, studio merch..." }) => {
  const { products, searchQuery, setSearchQuery } = useProducts();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Suggestions filtered in real time (shows top popular picks if empty & focused)
  const suggestions = React.useMemo(() => {
    if (!searchQuery.trim()) {
      return products.slice(0, 4);
    }
    const q = searchQuery.toLowerCase().trim();
    return products.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.categoryName?.toLowerCase().includes(q) ||
      p.brand?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [products, searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsOpen(false);
    if (onSearchSubmit) onSearchSubmit(searchQuery);
  };

  const handleSelect = (product) => {
    setIsOpen(false);
    if (onSelectProduct) {
      onSelectProduct(product);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-slate-800 placeholder-slate-400 text-sm rounded-full pl-10 pr-9 py-2.5 transition border border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setIsOpen(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </form>

      {/* Autocomplete Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 overflow-hidden animate-slide-up">
          <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Matching Products ({suggestions.length})
          </div>
          <div className="divide-y divide-slate-50">
            {suggestions.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelect(p)}
                className="w-full px-3 py-2.5 flex items-center gap-3 hover:bg-orange-50/60 transition text-left group"
              >
                <img
                  src={p.imageUrls?.[0]}
                  alt={p.title}
                  className="w-10 h-10 rounded-lg object-cover bg-slate-100 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate group-hover:text-brand-600">
                    {p.title}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {p.brand} • <span className="text-brand-600 font-medium">{formatCurrency(p.price)}</span>
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-500 -translate-x-1 group-hover:translate-x-0 transition" />
              </button>
            ))}
          </div>

          <div className="p-2 border-t border-slate-100 bg-slate-50/60">
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full text-center text-xs font-semibold text-brand-600 hover:text-brand-700 py-1"
            >
              See all results for "{searchQuery}"
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
