import React from 'react';
import { ProductCard } from './ProductCard';
import { PackageOpen } from 'lucide-react';

export const ProductGrid = ({ products, onNavigate, emptyMessage = "No products found matching your selection." }) => {
  if (!products || products.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center my-6">
        <div className="w-16 h-16 rounded-full bg-orange-50 text-brand-500 mx-auto flex items-center justify-center mb-3">
          <PackageOpen className="w-8 h-8" />
        </div>
        <h3 className="text-base font-bold text-slate-800">{emptyMessage}</h3>
        <p className="text-xs text-slate-500 mt-1">Try adjusting your filters, price range, or search keywords.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  );
};
