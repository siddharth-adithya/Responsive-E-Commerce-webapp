import React from 'react';
import { Sparkles, MapPin, Clock, Phone, Mail, ShieldCheck, Heart } from 'lucide-react';
import { SiadMessLogo } from './SiadMessLogo';

export const Footer = ({ onNavigate }) => {
  return (
    <footer className="bg-dark-900 text-slate-300 pt-16 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Vision */}
          <div className="lg:col-span-2 space-y-4">
            <SiadMessLogo onClick={() => onNavigate('/')} dark={true} />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Artisan campus dining and design studio lifestyle store. Fresh chef-crafted bowls, nitro cold brews, and essential gear delivered direct to campus studios and hostel blocks.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>Yelahanka Campus, Bengaluru</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>8:00 AM – 11:00 PM Daily</span>
              </div>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Storefront</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('/catalog?category=meal-plans-and-bowls')} className="hover:text-brand-400 transition">
                  Meal Plans & Bowls
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/catalog?category=artisan-cafe-and-bakery')} className="hover:text-brand-400 transition">
                  Café & Bakery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/catalog?category=campus-snacks-and-munchies')} className="hover:text-brand-400 transition">
                  Study Snacks & Drinks
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/catalog?category=bags')} className="hover:text-brand-400 transition">
                  Bags & Totes
                </button>
              </li>
            </ul>
          </div>

          {/* Student Services */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Campus Care</h4>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => onNavigate('/account?tab=orders')} className="hover:text-brand-400 transition">Track Live Order</button></li>
              <li><button onClick={() => onNavigate('/account')} className="hover:text-brand-400 transition">Hostel Delivery Addresses</button></li>
              <li><span className="text-slate-500">FSSAI Certified Hygienic Kitchen</span></li>
              <li><span className="text-slate-500">Razorpay Verified 100% Refunds</span></li>
            </ul>
          </div>

          {/* Student Pass Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Mess Pass Perks</h4>
            <p className="text-xs text-slate-400 mb-3">
              Get notified when weekend special feast passes & seasonal roasts drop.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to SIAD Mess campus updates!'); }} className="space-y-2">
              <input
                type="email"
                placeholder="your.name@siad.ac.in"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-2 rounded-xl text-xs transition shadow-md shadow-brand-500/20"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} SIAD Mess. Built for creative minds on campus.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span className="flex items-center gap-1 text-slate-400">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for SIAD Campus
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
