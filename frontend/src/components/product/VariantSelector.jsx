import React from 'react';
import { formatCurrency } from '../../utils/formatters';

export const VariantSelector = ({ variants = [], selectedVariant, onSelectVariant }) => {
  if (!variants || variants.length <= 1) return null;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Select Option / Variant
        </label>
        {selectedVariant && (
          <span className="text-xs text-brand-600 font-semibold">
            {selectedVariant.name}: {selectedVariant.optionValue}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2.5">
        {variants.map(variant => {
          const isSelected = selectedVariant?.id === variant.id;
          const delta = Number(variant.priceDelta) || 0;

          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelectVariant(variant)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition min-h-[44px] flex items-center gap-2 ${
                isSelected
                  ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-500'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span>{variant.optionValue}</span>
              {delta > 0 && (
                <span className={`text-[11px] px-1.5 py-0.5 rounded-md ${
                  isSelected ? 'bg-brand-200/60 text-brand-900' : 'bg-slate-100 text-slate-600'
                }`}>
                  +{formatCurrency(delta)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
