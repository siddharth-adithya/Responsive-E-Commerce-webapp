import React, { useState, useEffect } from 'react';
import { Star, ShoppingBag, Zap, ShieldCheck, Truck, RotateCcw, ArrowLeft, Heart, Share2, Plus, Minus } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { ProductImageGallery } from '../components/product/ProductImageGallery';
import { VariantSelector } from '../components/product/VariantSelector';
import { ReviewSection } from '../components/product/ReviewSection';
import { ProductCard } from '../components/product/ProductCard';
import { formatCurrency, getDiscountPercentage } from '../utils/formatters';

export const ProductDetailPage = ({ productIdOrSlug, onNavigate }) => {
  const { products } = useProducts();
  const { addToCart, openCart } = useCart();

  // Find product by id or slug
  const product = products.find(p => p.slug === productIdOrSlug || String(p.id) === String(productIdOrSlug)) || products[0];

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product?.variants?.length > 0) {
      setSelectedVariant(product.variants[0]);
    } else {
      setSelectedVariant(null);
    }
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center">
        <h2 className="text-xl font-bold">Product not found</h2>
        <button onClick={() => onNavigate('/catalog')} className="mt-4 text-brand-600 font-bold">
          Back to Catalog
        </button>
      </div>
    );
  }

  // Calculate dynamic variant price
  const priceDelta = Number(selectedVariant?.priceDelta) || 0;
  const currentPrice = Number(product.price) + priceDelta;
  const comparePrice = product.compareAtPrice ? Number(product.compareAtPrice) + priceDelta : null;
  const discount = getDiscountPercentage(currentPrice, comparePrice);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant);
    onNavigate('/checkout');
  };

  // Related products from same category
  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.categoryId === product.categoryId || p.categorySlug === product.categorySlug))
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      
      {/* Back button breadcrumb */}
      <div className="mb-6">
        <button
          onClick={() => onNavigate('/catalog')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalog
        </button>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Image Gallery (5 cols) */}
        <div className="lg:col-span-6 xl:col-span-5">
          <ProductImageGallery
            images={product.imageUrls}
            title={product.title}
          />
        </div>

        {/* Right Column: Product Info & Purchase Controls (7 cols) */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-6">
          <div>
            {/* Brand & Badges */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-600 bg-brand-50 px-2.5 py-1 rounded-md">
                {product.brand || "SIAD Mess Kitchen"}
              </span>

              <div className="flex items-center gap-2">
                {product.inStock ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> In Stock Ready
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Sold Out Today
                  </span>
                )}
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {product.title}
            </h1>

            {/* Rating breakdown */}
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-lg">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="font-extrabold text-sm text-slate-800">{product.rating || 4.8}</span>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                ({product.reviewCount || 24} student ratings & campus reviews)
              </span>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-baseline gap-3">
            <span className="text-3xl font-black text-slate-900">
              {formatCurrency(currentPrice)}
            </span>
            {comparePrice && (
              <span className="text-base text-slate-400 line-through">
                {formatCurrency(comparePrice)}
              </span>
            )}
            {discount && (
              <span className="bg-brand-500 text-white text-xs font-black px-2.5 py-1 rounded-md">
                Save {discount}%
              </span>
            )}
            <span className="text-[11px] text-slate-400 ml-auto">Inclusive of 5% campus tax</span>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Overview</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Variant Selector */}
          <VariantSelector
            variants={product.variants}
            selectedVariant={selectedVariant}
            onSelectVariant={setSelectedVariant}
          />

          {/* Quantity Controls & Purchase Buttons */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Quantity</span>
              <div className="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-slate-600 hover:bg-slate-100 transition min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-sm font-bold text-slate-800">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-slate-600 hover:bg-slate-100 transition min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden sm:flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 py-4 px-6 bg-slate-900 hover:bg-black text-white font-bold rounded-2xl transition flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 min-h-[50px]"
              >
                <ShoppingBag className="w-5 h-5 text-brand-400" />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="flex-1 py-4 px-6 bg-brand-500 hover:bg-brand-600 text-white font-extrabold rounded-2xl transition flex items-center justify-center gap-2 shadow-xl shadow-brand-500/25 active:scale-95 disabled:opacity-50 min-h-[50px]"
              >
                <Zap className="w-5 h-5 fill-white" />
                Buy Now
              </button>
            </div>
          </div>

          {/* Delivery & Assurance Pills */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50">
              <Truck className="w-4 h-4 text-brand-500" />
              <span>Campus Delivery in 15-20 mins</span>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Hygienic Kitchen Prep</span>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <ReviewSection
        reviews={product.reviews}
        rating={product.rating}
        reviewCount={product.reviewCount}
      />

      {/* Related Products Recommendation */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 pt-10 border-t border-slate-200">
          <h3 className="text-xl font-black text-slate-900 mb-6">
            You Might Also Like
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map(rel => (
              <ProductCard key={rel.id} product={rel} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      )}

      {/* Sticky Mobile "Add to Cart / Buy Now" Bottom Bar (< 768px) */}
      <div className="sm:hidden fixed bottom-14 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total</p>
            <p className="text-lg font-black text-slate-900 leading-tight">
              {formatCurrency(currentPrice * quantity)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex-1 py-3 px-3 bg-slate-900 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 min-h-[44px]"
          >
            <ShoppingBag className="w-4 h-4 text-brand-400" />
            Add to Cart
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={!product.inStock}
            className="flex-1 py-3 px-3 bg-brand-500 text-white rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-brand-500/25 min-h-[44px]"
          >
            <Zap className="w-4 h-4 fill-white" />
            Buy Now
          </button>
        </div>
      </div>

    </div>
  );
};
