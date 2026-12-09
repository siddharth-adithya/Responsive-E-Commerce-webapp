import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { GST_TAX_RATE, FREE_DELIVERY_THRESHOLD, STANDARD_DELIVERY_FEE, COUPONS } from '../utils/constants';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { showToast } = useToast();

  const [items, setItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('siad_mess_cart');
      return savedCart ? JSON.parse(savedCart) : [
        // Seed 1 default delicious item in the cart for immediate preview delight
        {
          id: 1,
          productId: 1,
          cartItemId: "1-Standard Thali",
          title: "SIAD Royal Thali Meal Box",
          price: 220,
          quantity: 1,
          variantInfo: "Standard Thali",
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80",
          maxStock: 30
        }
      ];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('siad_mess_cart', JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [items]);

  const addToCart = (product, quantity = 1, selectedVariant = null) => {
    const variantName = selectedVariant ? selectedVariant.optionValue : (product.variants?.[0]?.optionValue || "Standard");
    const priceDelta = Number(selectedVariant?.priceDelta) || 0;
    const finalPrice = Number(product.price) + priceDelta;
    const cartItemId = `${product.id}-${variantName}`;

    setItems(prevItems => {
      const existingIndex = prevItems.findIndex(item => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      } else {
        return [
          ...prevItems,
          {
            id: product.id,
            productId: product.id,
            cartItemId,
            title: product.title,
            price: finalPrice,
            quantity,
            variantInfo: variantName,
            image: product.imageUrls?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80',
            maxStock: product.stockQuantity || 50
          }
        ];
      }
    });

    showToast(`Added ${quantity}x "${product.title}" to cart!`, 'success');
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }

    setItems(prev =>
      prev.map(item =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: Math.min(newQty, item.maxStock || 99) }
          : item
      )
    );
  };

  const removeFromCart = (cartItemId) => {
    setItems(prev => prev.filter(item => item.cartItemId !== cartItemId));
    showToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
    setCouponCode('');
  };

  const applyCoupon = (code) => {
    const trimmed = (code || couponCode).toUpperCase().trim();
    if (!trimmed) {
      showToast('Please enter a coupon code', 'error');
      return false;
    }

    const coupon = COUPONS[trimmed];
    if (!coupon) {
      showToast(`Coupon "${trimmed}" is invalid`, 'error');
      return false;
    }

    if (subtotal < coupon.minOrder) {
      showToast(`Minimum order of ₹${coupon.minOrder} required for ${trimmed}`, 'error');
      return false;
    }

    setAppliedCoupon({ code: trimmed, ...coupon });
    showToast(`Coupon "${trimmed}" applied: ${coupon.description}!`, 'success');
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    showToast('Coupon removed', 'info');
  };

  // Calculations
  const subtotal = useMemo(() => {
    return items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }, [items]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountPercent) {
      return Math.round((subtotal * appliedCoupon.discountPercent) / 100);
    }
    if (appliedCoupon.discountFlat) {
      return appliedCoupon.discountFlat;
    }
    return 0;
  }, [appliedCoupon, subtotal]);

  const taxableAmount = Math.max(0, subtotal - discountAmount);

  const tax = useMemo(() => {
    return Math.round(taxableAmount * GST_TAX_RATE);
  }, [taxableAmount]);

  const shippingFee = useMemo(() => {
    if (items.length === 0) return 0;
    if (appliedCoupon?.freeShipping) return 0;
    return taxableAmount >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  }, [items.length, appliedCoupon, taxableAmount]);

  const totalAmount = useMemo(() => {
    if (items.length === 0) return 0;
    return taxableAmount + tax + shippingFee;
  }, [items.length, taxableAmount, tax, shippingFee]);

  const totalItemCount = useMemo(() => {
    return items.reduce((acc, item) => acc + item.quantity, 0);
  }, [items]);

  return (
    <CartContext.Provider value={{
      items,
      isCartOpen,
      setIsCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      toggleCart: () => setIsCartOpen(prev => !prev),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      couponCode,
      setCouponCode,
      appliedCoupon,
      applyCoupon,
      removeCoupon,
      subtotal,
      discountAmount,
      tax,
      shippingFee,
      totalAmount,
      totalItemCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
