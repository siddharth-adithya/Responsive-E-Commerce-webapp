import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex gap-3 sm:gap-4 py-3.5 border-b border-slate-100 last:border-0 group">
      {/* Thumbnail */}
      <img
        src={item.image}
        alt={item.title}
        className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl object-cover bg-slate-100 flex-shrink-0 border border-slate-100"
      />

      {/* Item info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start gap-2">
            <h4 className="text-sm font-bold text-slate-800 line-clamp-1 leading-snug">
              {item.title}
            </h4>
            <button
              type="button"
              onClick={() => onRemove(item.cartItemId)}
              className="text-slate-400 hover:text-rose-500 p-1 -mr-1 transition"
              aria-label="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          {item.variantInfo && (
            <span className="inline-block text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md mt-1">
              {item.variantInfo}
            </span>
          )}
        </div>

        {/* Price & Quantity Controls */}
        <div className="flex items-center justify-between mt-2">
          <span className="font-extrabold text-slate-900 text-sm sm:text-base">
            {formatCurrency(item.price * item.quantity)}
          </span>

          <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 overflow-hidden">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.cartItemId, item.quantity - 1)}
              className="p-1.5 sm:p-2 text-slate-600 hover:bg-slate-200 transition min-w-[32px] min-h-[32px] flex items-center justify-center"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-8 text-center text-xs sm:text-sm font-bold text-slate-800">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.cartItemId, item.quantity + 1)}
              className="p-1.5 sm:p-2 text-slate-600 hover:bg-slate-200 transition min-w-[32px] min-h-[32px] flex items-center justify-center"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
