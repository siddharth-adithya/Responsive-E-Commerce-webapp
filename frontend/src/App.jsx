import React, { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { MobileBottomNav } from './components/common/MobileBottomNav';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { AuthPage } from './pages/AuthPage';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';

export function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    return window.location.hash ? window.location.hash.replace('#', '') : '/';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const path = window.location.hash ? window.location.hash.replace('#', '') : '/';
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Parse path and query parameters
  const [pathOnly, queryString] = currentPath.split('?');
  const queryParams = React.useMemo(() => {
    const params = {};
    if (queryString) {
      new URLSearchParams(queryString).forEach((val, key) => {
        params[key] = val;
      });
    }
    return params;
  }, [queryString]);

  // Route resolver
  let pageComponent = null;

  if (pathOnly === '/' || pathOnly === '') {
    pageComponent = <HomePage onNavigate={navigate} />;
  } else if (pathOnly === '/catalog') {
    pageComponent = <CatalogPage onNavigate={navigate} queryParams={queryParams} />;
  } else if (pathOnly.startsWith('/product/')) {
    const identifier = pathOnly.replace('/product/', '');
    pageComponent = <ProductDetailPage productIdOrSlug={identifier} onNavigate={navigate} />;
  } else if (pathOnly === '/cart') {
    pageComponent = <CartPage onNavigate={navigate} />;
  } else if (pathOnly === '/checkout') {
    pageComponent = <CheckoutPage onNavigate={navigate} />;
  } else if (pathOnly.startsWith('/order-confirmation/')) {
    const orderNum = pathOnly.replace('/order-confirmation/', '');
    pageComponent = <OrderConfirmationPage orderNumber={orderNum} onNavigate={navigate} />;
  } else if (pathOnly === '/auth') {
    pageComponent = <AuthPage onNavigate={navigate} />;
  } else if (pathOnly === '/account') {
    pageComponent = <AccountPage onNavigate={navigate} defaultTab={queryParams.tab || 'orders'} />;
  } else if (pathOnly === '/admin') {
    pageComponent = <AdminPage onNavigate={navigate} />;
  } else {
    pageComponent = <HomePage onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800">
      {/* Top Header */}
      <Navbar onNavigate={navigate} currentPath={pathOnly} currentCategory={queryParams.category} />

      {/* Main Page Content */}
      <main className="flex-1">
        {pageComponent}
      </main>

      {/* Global Slide-Over Cart Drawer */}
      <CartDrawer onNavigate={navigate} />

      {/* Fixed Mobile Bottom Navigation Bar (< 768px) */}
      <MobileBottomNav currentPath={pathOnly} onNavigate={navigate} />

      {/* Footer */}
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
