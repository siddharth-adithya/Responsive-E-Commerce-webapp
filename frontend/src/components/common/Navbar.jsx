import React, { useState } from 'react';
import { ShoppingBag, User, Menu, X, Shield, ChevronDown, LogOut, Package, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { SearchAutocomplete } from './SearchAutocomplete';
import { SiadMessLogo } from './SiadMessLogo';

export const Navbar = ({ onNavigate, currentPath = '/', currentCategory = null }) => {
  const { totalItemCount, openCart } = useCart();
  const { user, isAdmin, logout, switchAccount } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const isHomeActive = currentPath === '/' && !currentCategory;
  const isAllCatalogActive = currentPath === '/catalog' && (!currentCategory || currentCategory === 'all');
  const isMealPlansActive = currentCategory === 'meal-plans-and-bowls';
  const isCafeActive = currentCategory === 'artisan-cafe-and-bakery';
  const isSnacksActive = currentCategory === 'campus-snacks-and-munchies';
  const isBagsActive = currentCategory === 'bags' || currentCategory === 'studio-merch-and-essentials';

  const getNavClass = (isActive) => `
    relative px-3.5 py-2 rounded-xl text-sm font-bold border-2 transition-all duration-200 cursor-pointer
    ${isActive
      ? 'border-brand-500 bg-brand-50 text-brand-600 shadow-sm'
      : 'border-transparent text-slate-600 hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50/60'
    }
  `;

  const handleSelectProduct = (product) => {
    if (onNavigate) {
      onNavigate(`/product/${product.slug || product.id}`);
    }
  };

  const handleSearchSubmit = (query) => {
    if (onNavigate) {
      onNavigate(`/catalog?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-dark-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-brand-500/20 text-brand-400 font-semibold px-2 py-0.5 rounded-full text-[11px] flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Campus Flash
            </span>
            <span className="hidden sm:inline">Use code <strong className="text-white">WELCOME10</strong> for 10% off your meal box • Free hostel delivery above ₹299!</span>
            <span className="sm:hidden">Free hostel delivery above ₹299!</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {/* Quick Demo Role Switcher for instant testing */}
            <div className="flex items-center gap-1 bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-700">
              <span className="text-[10px] text-slate-400">Demo Role:</span>
              <button
                onClick={() => switchAccount('student')}
                className={`text-[11px] px-1.5 py-0.5 rounded ${!isAdmin ? 'bg-brand-500 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                Student
              </button>
              <button
                onClick={() => switchAccount('admin')}
                className={`text-[11px] px-1.5 py-0.5 rounded ${isAdmin ? 'bg-brand-500 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-3 gap-4">
            
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Brand Logo - Calligraphy & Aesthetic */}
            <SiadMessLogo onClick={() => onNavigate('/')} />

            {/* Desktop Navigation Links with Hollow Box Hover Effect */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
              <button
                onClick={() => onNavigate('/')}
                className={getNavClass(isHomeActive)}
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('/catalog')}
                className={getNavClass(isAllCatalogActive)}
              >
                All Products
              </button>
              <button
                onClick={() => onNavigate('/catalog?category=meal-plans-and-bowls')}
                className={getNavClass(isMealPlansActive)}
              >
                Meal Plans
              </button>
              <button
                onClick={() => onNavigate('/catalog?category=artisan-cafe-and-bakery')}
                className={getNavClass(isCafeActive)}
              >
                Café & Bakery
              </button>
              <button
                onClick={() => onNavigate('/catalog?category=campus-snacks-and-munchies')}
                className={getNavClass(isSnacksActive)}
              >
                Snacks
              </button>
              <button
                onClick={() => onNavigate('/catalog?category=bags')}
                className={getNavClass(isBagsActive)}
              >
                Bags
              </button>
            </nav>

            {/* Desktop Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xs lg:max-w-md mx-2">
              <SearchAutocomplete
                onSelectProduct={handleSelectProduct}
                onSearchSubmit={handleSearchSubmit}
              />
            </div>

            {/* Right Action Icons: User Account & Cart */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* User Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-xl text-slate-700 hover:bg-slate-100 transition min-h-[44px]"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs">
                    {user?.fullName?.charAt(0) || 'U'}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[100px]">
                      {user?.fullName?.split(' ')[0] || 'Account'}
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium">
                      {isAdmin ? 'Admin' : 'Student'}
                    </p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
                </button>

                {/* Dropdown Menu */}
                {isUserDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50 animate-slide-up">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-bold text-slate-900 truncate">{user?.email}</p>
                      {isAdmin && (
                        <span className="inline-flex items-center gap-1 mt-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                          <Shield className="w-3 h-3" /> Admin Privileges
                        </span>
                      )}
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          onNavigate('/account');
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-orange-50 hover:text-brand-600 flex items-center gap-2 font-medium"
                      >
                        <User className="w-4 h-4" /> My Profile & Addresses
                      </button>

                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          onNavigate('/account?tab=orders');
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-orange-50 hover:text-brand-600 flex items-center gap-2 font-medium"
                      >
                        <Package className="w-4 h-4" /> Order History
                      </button>

                      {isAdmin && (
                        <button
                          onClick={() => {
                            setIsUserDropdownOpen(false);
                            onNavigate('/admin');
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-amber-700 hover:bg-amber-50 flex items-center gap-2 font-semibold"
                        >
                          <Shield className="w-4 h-4" /> Store Admin Panel
                        </button>
                      )}
                    </div>

                    <div className="pt-1 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          logout();
                          onNavigate('/auth');
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-medium"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Shopping Cart Button */}
              <button
                type="button"
                onClick={openCart}
                className="relative flex items-center gap-2 bg-brand-500 hover:bg-brand-600 active:scale-95 text-white px-3.5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-brand-500/25 transition min-h-[44px]"
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Cart</span>
                {totalItemCount > 0 && (
                  <span className="bg-white text-brand-600 text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center -ml-0.5">
                    {totalItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search Input Sub-Bar */}
          <div className="md:hidden pb-3">
            <SearchAutocomplete
              onSelectProduct={handleSelectProduct}
              onSearchSubmit={handleSearchSubmit}
            />
          </div>
        </div>

        {/* Mobile Slide-down Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-2 animate-slide-up shadow-lg">
            <button
              onClick={() => { setIsMobileMenuOpen(false); onNavigate('/'); }}
              className="w-full text-left px-3 py-2.5 rounded-xl font-semibold text-slate-800 hover:bg-slate-50 flex items-center justify-between"
            >
              Home
            </button>
            <button
              onClick={() => { setIsMobileMenuOpen(false); onNavigate('/catalog'); }}
              className="w-full text-left px-3 py-2.5 rounded-xl font-semibold text-slate-800 hover:bg-slate-50"
            >
              All Catalog
            </button>
            <button
              onClick={() => { setIsMobileMenuOpen(false); onNavigate('/catalog?category=meal-plans-and-bowls'); }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 pl-6"
            >
              🍱 Meal Plans & Bowls
            </button>
            <button
              onClick={() => { setIsMobileMenuOpen(false); onNavigate('/catalog?category=artisan-cafe-and-bakery'); }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 pl-6"
            >
              ☕ Artisan Café & Bakery
            </button>
            <button
              onClick={() => { setIsMobileMenuOpen(false); onNavigate('/catalog?category=campus-snacks-and-munchies'); }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 pl-6"
            >
              🍪 Campus Snacks & Munchies
            </button>
            <button
              onClick={() => { setIsMobileMenuOpen(false); onNavigate('/catalog?category=bags'); }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 pl-6"
            >
              🎒 Bags
            </button>

            {isAdmin && (
              <div className="pt-2 border-t border-slate-100">
                <button
                  onClick={() => { setIsMobileMenuOpen(false); onNavigate('/admin'); }}
                  className="w-full text-left px-3 py-2.5 rounded-xl font-bold text-amber-700 bg-amber-50 flex items-center gap-2"
                >
                  <Shield className="w-4 h-4" /> Open Admin Panel
                </button>
              </div>
            )}
          </div>
        )}
      </header>
    </>
  );
};
