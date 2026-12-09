import React from 'react';
import { Home, Compass, Search, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const MobileBottomNav = ({ currentPath, onNavigate }) => {
  const { totalItemCount, openCart } = useCart();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Catalog', path: '/catalog', icon: Compass },
    { label: 'Cart', action: openCart, icon: ShoppingBag, badge: totalItemCount },
    { label: 'Profile', path: '/account', icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg px-2 py-1 safe-area-pb">
      <div className="flex items-center justify-around">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = item.path && currentPath === item.path;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (item.action) {
                  item.action();
                } else if (item.path && onNavigate) {
                  onNavigate(item.path);
                }
              }}
              className={`relative flex flex-col items-center justify-center min-h-[48px] min-w-[56px] py-1 px-2 rounded-xl transition-all ${
                isActive ? 'text-brand-600 font-bold' : 'text-slate-500 hover:text-slate-900 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-brand-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] mt-1 tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
