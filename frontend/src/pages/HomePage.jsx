import React from 'react';
import { ArrowRight, Sparkles, Clock, ShieldCheck, Flame, Heart, Coffee, Utensils, Cookie, ShoppingBag, ChevronRight } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/product/ProductCard';

export const HomePage = ({ onNavigate }) => {
  const { products, categories } = useProducts();

  const trendingProducts = products.filter(p => p.trending).slice(0, 4);
  const newArrivals = products.filter(p => p.newArrival).slice(0, 4);

  return (
    <div className="space-y-12 sm:space-y-16 pb-12">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-dark-900 text-white mx-4 sm:mx-6 lg:mx-8 mt-4 sm:mt-6 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-900/90 to-transparent z-10" />
        
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&auto=format&fit=crop&q=80"
          alt="SIAD Mess Atmosphere"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 scale-105"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 py-16 sm:py-24 lg:py-28 flex flex-col items-start max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-brand-500/20 border border-brand-500/30 text-brand-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Official SIAD Campus Commissary & Kitchen
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-6">
            Fuel Your Creativity. <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-amber-300 to-brand-500">
              Gourmet Campus Eats
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
            Chef-crafted wholesome thali bowls, slow-steeped nitro cold brews, and studio design gear. Delivered hot to your campus hostel block and design studios.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => onNavigate('/catalog')}
              className="py-4 px-8 bg-brand-500 hover:bg-brand-600 text-white font-extrabold rounded-2xl shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 transition active:scale-95 text-sm"
            >
              Order Now <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/catalog?category=meal-plans-and-bowls')}
              className="py-4 px-6 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 backdrop-blur-md transition active:scale-95 text-sm text-center"
            >
              Weekly Mess Passes
            </button>
          </div>

          {/* Quick stats banner */}
          <div className="grid grid-cols-3 gap-6 pt-10 mt-8 border-t border-slate-800 w-full max-w-md">
            <div>
              <p className="text-xl sm:text-2xl font-black text-white">15 Min</p>
              <p className="text-[11px] text-slate-400">Campus Delivery</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-white">4.9 ★</p>
              <p className="text-[11px] text-slate-400">Student Reviews</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-white">100%</p>
              <p className="text-[11px] text-slate-400">Fresh Daily Prep</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Props / Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-soft flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-brand-500 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-800">Swift Hostel Delivery</h4>
              <p className="text-[11px] text-slate-400">Blocks A, B, C & Studio Wings</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-soft flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-800">FSSAI Certified</h4>
              <p className="text-[11px] text-slate-400">100% Hygienic campus kitchen</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-soft flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-800">Freshly Baked & Brewed</h4>
              <p className="text-[11px] text-slate-400">Small batches crafted daily</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-soft flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-800">Razorpay Verified</h4>
              <p className="text-[11px] text-slate-400">UPI, Cards & Instant Refunds</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Explore by Category
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Specially curated for design studio marathons and daily campus cravings.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/catalog')}
            className="text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            All Categories <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onNavigate(`/catalog?category=${cat.slug}`)}
              className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-slate-900 cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={cat.imageUrl}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 opacity-70 group-hover:opacity-80 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-end text-white">
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">
                  Menu Section
                </span>
                <h3 className="text-base sm:text-lg font-extrabold leading-tight mt-0.5 group-hover:translate-x-1 transition">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-300 line-clamp-1 mt-1">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Trending Now Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-brand-500 animate-pulse" />
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Trending on Campus
            </h2>
          </div>
          <button
            onClick={() => onNavigate('/catalog?sort=trending')}
            className="text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            View Trending <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {trendingProducts.map(p => (
            <ProductCard key={p.id} product={p} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* 5. Promotional Mid-Page Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-amber-500 via-brand-500 to-brand-600 p-8 sm:p-12 text-white overflow-hidden shadow-xl shadow-brand-500/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="bg-white/20 text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full">
              Student Saver Pass
            </span>
            <h3 className="text-2xl sm:text-3xl font-black leading-tight">
              Save up to ₹400 with the 5-Day Weekly Mess Pass
            </h3>
            <p className="text-brand-100 text-xs sm:text-sm leading-relaxed">
              No waiting in lines during peak 1:00 PM lunch rushes. Reserved meal trays, fresh hot bowls, and free dessert every Friday.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/product/weekly-lunch-mess-pass-5-days')}
            className="bg-slate-900 hover:bg-black text-white font-extrabold text-sm px-8 py-4 rounded-2xl shadow-xl transition active:scale-95 flex-shrink-0"
          >
            Claim 5-Day Pass (₹899)
          </button>
        </div>
      </section>

      {/* 6. New Arrivals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              New Arrivals & Chef Specials
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Fresh recipes and newly restocked studio essentials.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/catalog?sort=newest')}
            className="text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            See All New <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {newArrivals.map(p => (
            <ProductCard key={p.id} product={p} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

    </div>
  );
};
