import React from 'react';
import { CheckCircle, Clock, MapPin, Printer, ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const OrderConfirmationPage = ({ orderNumber = "SIAD-261121-8941", onNavigate }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      
      {/* Celebration Card */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden p-6 sm:p-10 text-center animate-slide-up">
        
        {/* Success Icon */}
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6 shadow-inner">
          <CheckCircle className="w-10 h-10" />
        </div>

        <span className="bg-brand-50 text-brand-700 font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
          Payment Confirmed
        </span>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 mt-3 mb-2">
          Order Placed Successfully!
        </h1>

        <p className="text-slate-500 text-sm max-w-md mx-auto">
          Thank you for ordering with <strong className="text-slate-800">SIAD Mess</strong>. The kitchen is preparing your fresh order right now.
        </p>

        {/* Order Details Highlight */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 my-8 max-w-md mx-auto text-left space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500">Order Reference</span>
            <span className="font-mono font-bold text-slate-900 bg-white px-2 py-1 rounded border border-slate-200">
              #{orderNumber}
            </span>
          </div>

          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500">Estimated Delivery</span>
            <span className="font-bold text-emerald-700 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> 15 - 20 Minutes
            </span>
          </div>

          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500">Payment Status</span>
            <span className="font-bold text-slate-800">Paid via Razorpay</span>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('/account?tab=orders')}
            className="w-full sm:w-auto py-3.5 px-6 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2"
          >
            Track in Order History
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={handlePrint}
            className="w-full sm:w-auto py-3.5 px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4" />
            Print Receipt
          </button>

          <button
            onClick={() => onNavigate('/catalog')}
            className="w-full sm:w-auto py-3.5 px-5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl text-xs sm:text-sm hover:bg-slate-50 transition"
          >
            Continue Shopping
          </button>
        </div>

      </div>

    </div>
  );
};
