import React, { useState } from 'react';
import { Star, Plus, Check, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency, getDiscountPercentage } from '../../utils/formatters';

export const ProductCard = ({ product, onNavigate }) => {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const discount = getDiscountPercentage(product.price, product.compareAtPrice);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleClickCard = () => {
    if (onNavigate) {
      onNavigate(`/product/${product.slug || product.id}`);
    }
  };

  return (
    <div
      onClick={handleClickCard}
      className="group relative bg-white rounded-2xl border border-slate-100 shadow-soft hover:shadow-xl hover:border-brand-200 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
    >
      {/* Image Container with Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={product.imageUrls?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80'}
          alt={product.title}
          loading="lazy"
          style={{
            transform: product.imageZoom ? `scale(${product.imageZoom / 100})` : undefined,
            objectPosition: product.imagePosition || 'center',
            filter: product.imageFilter === 'warm' ? 'sepia(18%) saturate(120%)'
                  : product.imageFilter === 'crisp' ? 'contrast(115%) brightness(102%)'
                  : product.imageFilter === 'vibrant' ? 'contrast(108%) saturate(135%)'
                  : undefined
          }}
          className={`w-full h-full transition-transform duration-500 ${
            product.imageFit === 'contain' ? 'object-contain p-2 bg-slate-50' : 'object-cover group-hover:scale-105'
          }`}
        />

        {/* Floating Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start z-10">
          {discount && (
            <span className="bg-brand-500 text-white font-extrabold text-[11px] px-2 py-0.5 rounded-md shadow-sm">
              Save {discount}%
            </span>
          )}
          {product.newArrival && (
            <span className="bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-md uppercase tracking-wider shadow-sm">
              New
            </span>
          )}
          {product.trending && !product.newArrival && (
            <span className="bg-dark-900 text-amber-400 font-bold text-[10px] px-2 py-0.5 rounded-md uppercase tracking-wider shadow-sm">
              Trending
            </span>
          )}
        </div>

        {/* Out of Stock overlay if applicable */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Sold Out for Today
            </span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="truncate font-medium">{product.brand || "SIAD Mess"}</span>
            {product.rating > 0 && (
              <span className="flex items-center gap-1 font-bold text-slate-700 bg-amber-50 px-1.5 py-0.5 rounded text-[11px]">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-brand-600 transition">
            {product.title}
          </h3>
        </div>

        {/* Price & Action row */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-black text-slate-900">
                {formatCurrency(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  {formatCurrency(product.compareAtPrice)}
                </span>
              )}
            </div>
            {product.stockQuantity > 0 && product.stockQuantity <= 5 && (
              <span className="text-[10px] font-semibold text-rose-600 block">
                Only {product.stockQuantity} left!
              </span>
            )}
          </div>

          {/* Quick Add Button */}
          {product.inStock && (
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={isAdded}
              className={`min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center transition-all ${
                isAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-brand-50 text-brand-600 hover:bg-brand-500 hover:text-white shadow-sm'
              }`}
              title="Add to Cart"
              aria-label="Add to cart"
            >
              {isAdded ? (
                <Check className="w-5 h-5 animate-scale" />
              ) : (
                <Plus className="w-5 h-5" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
