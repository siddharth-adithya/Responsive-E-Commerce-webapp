import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, ShieldCheck, Truck, CreditCard, Sparkles, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiService } from '../services/api';
import { initiateRazorpayPayment } from '../services/razorpay';
import { formatCurrency } from '../utils/formatters';

export const CheckoutPage = ({ onNavigate }) => {
  const { items, subtotal, discountAmount, tax, shippingFee, totalAmount, clearCart, appliedCoupon } = useCart();
  const { user, token } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState(1); // 1: Address, 2: Delivery, 3: Review & Pay
  const [isProcessing, setIsProcessing] = useState(false);

  // Form States
  const [formData, setFormData] = useState({
    fullName: user?.fullName || 'Aditi Sharma',
    email: user?.email || 'student@siadmess.com',
    phone: user?.phone || '9123456789',
    hostelBlock: 'Block C, Room 304',
    campusAddress: 'Srishti / SIAD Campus Road, Yelahanka New Town, Bengaluru, Karnataka 560064',
    deliveryMethod: 'Standard Campus Delivery',
    notes: 'Please leave at hostel security reception if in studio critique.'
  });

  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center">
        <h2 className="text-2xl font-black text-slate-800">Your Cart is Empty</h2>
        <p className="text-sm text-slate-500 mt-2 mb-6">Add delicious meals or studio gear before heading to checkout!</p>
        <button
          onClick={() => onNavigate('/catalog')}
          className="px-6 py-3 bg-brand-500 text-white font-bold rounded-xl"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  const validateAddress = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email is required';
    if (!formData.phone.trim() || formData.phone.length < 10) errs.phone = 'Valid 10-digit mobile number required';
    if (!formData.hostelBlock.trim()) errs.hostelBlock = 'Hostel Block or Studio Room is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateAddress()) setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handlePlaceOrderWithRazorpay = async () => {
    setIsProcessing(true);

    try {
      const orderPayload = {
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress: `${formData.hostelBlock}, ${formData.campusAddress}`,
        deliveryMethod: formData.deliveryMethod,
        subtotal,
        discount: discountAmount,
        tax,
        shippingFee: formData.deliveryMethod === 'Express Pickup' ? 0 : shippingFee,
        totalAmount: formData.deliveryMethod === 'Express Pickup' ? Math.max(0, totalAmount - shippingFee) : totalAmount,
        couponCode: appliedCoupon?.code,
        paymentMethod: "RAZORPAY",
        items: items.map(item => ({
          productId: item.productId,
          variantInfo: item.variantInfo,
          quantity: item.quantity,
          price: item.price
        }))
      };

      // 1. Create order on backend / service
      const createdOrder = await apiService.createOrder(orderPayload, token);

      // 2. Launch Razorpay payment popup
      await initiateRazorpayPayment({
        amount: orderPayload.totalAmount,
        orderNumber: createdOrder.orderNumber,
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        onSuccess: (paymentData) => {
          clearCart();
          showToast('Payment successful! Order placed.', 'success');
          onNavigate(`/order-confirmation/${createdOrder.orderNumber}`);
        },
        onDismiss: () => {
          setIsProcessing(false);
          showToast('Payment was canceled. Order saved as pending.', 'info');
        },
        onError: (err) => {
          setIsProcessing(false);
          showToast('Payment error occurred. Please try again.', 'error');
        }
      });
    } catch (e) {
      console.error(e);
      setIsProcessing(false);
      showToast('Could not initiate checkout. Please try again.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Checkout Steps Progress Bar */}
      <div className="max-w-2xl mx-auto mb-10">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-0.5 bg-slate-200 z-0" />
          
          {[
            { num: 1, label: 'Hostel Address' },
            { num: 2, label: 'Delivery' },
            { num: 3, label: 'Review & Pay' }
          ].map(s => {
            const isCompleted = step > s.num;
            const isCurrent = step === s.num;

            return (
              <div key={s.num} className="relative z-10 flex flex-col items-center bg-[#F8FAFC] px-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : isCurrent
                    ? 'bg-brand-500 text-white ring-4 ring-brand-100 shadow-md'
                    : 'bg-slate-200 text-slate-500'
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : s.num}
                </div>
                <span className={`text-[11px] font-bold mt-1.5 ${
                  isCurrent ? 'text-brand-600' : 'text-slate-500'
                }`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Checkout Forms (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-soft">
          
          {/* STEP 1: Address Details */}
          {step === 1 && (
            <div className="space-y-5 animate-slide-up">
              <div>
                <h3 className="text-lg font-black text-slate-900">1. Campus Hostel / Studio Address</h3>
                <p className="text-xs text-slate-500 mt-0.5">Where should we deliver your order?</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500 ${
                      errors.fullName ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                    }`}
                  />
                  {errors.fullName && <p className="text-[11px] text-rose-500 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Contact Mobile *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500 ${
                      errors.phone ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-rose-500 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500 ${
                    errors.email ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                  }`}
                />
                {errors.email && <p className="text-[11px] text-rose-500 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hostel Block / Studio Lab *</label>
                <input
                  type="text"
                  value={formData.hostelBlock}
                  onChange={(e) => setFormData({ ...formData, hostelBlock: e.target.value })}
                  placeholder="e.g. Block C, Room 304 or Animation Lab 2"
                  className={`w-full border rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500 ${
                    errors.hostelBlock ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                  }`}
                />
                {errors.hostelBlock && <p className="text-[11px] text-rose-500 mt-1">{errors.hostelBlock}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Campus Landmark / Street</label>
                <input
                  type="text"
                  value={formData.campusAddress}
                  onChange={(e) => setFormData({ ...formData, campusAddress: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>

              <button
                type="button"
                onClick={handleNextStep}
                className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-sm shadow-md transition"
              >
                Continue to Delivery Method
              </button>
            </div>
          )}

          {/* STEP 2: Delivery Method */}
          {step === 2 && (
            <div className="space-y-5 animate-slide-up">
              <div>
                <h3 className="text-lg font-black text-slate-900">2. Select Delivery Method</h3>
                <p className="text-xs text-slate-500 mt-0.5">Choose your preferred fulfillment speed</p>
              </div>

              <div className="space-y-3">
                <label className={`block p-4 rounded-2xl border-2 cursor-pointer transition ${
                  formData.deliveryMethod === 'Standard Campus Delivery'
                    ? 'border-brand-500 bg-brand-50/50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}>
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={formData.deliveryMethod === 'Standard Campus Delivery'}
                      onChange={() => setFormData({ ...formData, deliveryMethod: 'Standard Campus Delivery' })}
                      className="mt-1 accent-brand-500"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-slate-900">Standard Campus Delivery</span>
                        <span className="text-xs font-extrabold text-brand-600">
                          {shippingFee === 0 ? "FREE" : formatCurrency(shippingFee)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Delivered right to your hostel block entrance or studio desk in 15–20 minutes.
                      </p>
                    </div>
                  </div>
                </label>

                <label className={`block p-4 rounded-2xl border-2 cursor-pointer transition ${
                  formData.deliveryMethod === 'Express Pickup'
                    ? 'border-brand-500 bg-brand-50/50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}>
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={formData.deliveryMethod === 'Express Pickup'}
                      onChange={() => setFormData({ ...formData, deliveryMethod: 'Express Pickup' })}
                      className="mt-1 accent-brand-500"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-slate-900">Express Mess Counter Pickup</span>
                        <span className="text-xs font-extrabold text-emerald-600">FREE</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Skip the queue! Pick up your boxed order from the VIP Priority Counter at SIAD Mess.
                      </p>
                    </div>
                  </div>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="flex-1 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-sm shadow-md"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Review & Razorpay Gateway */}
          {step === 3 && (
            <div className="space-y-6 animate-slide-up">
              <div>
                <h3 className="text-lg font-black text-slate-900">3. Review & Razorpay Secure Payment</h3>
                <p className="text-xs text-slate-500 mt-0.5">Pay seamlessly with Razorpay UPI, Cards, or NetBanking</p>
              </div>

              {/* Delivery info summary card */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Recipient:</span>
                  <span className="font-bold text-slate-800">{formData.fullName} ({formData.phone})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Address:</span>
                  <span className="font-bold text-slate-800">{formData.hostelBlock}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Method:</span>
                  <span className="font-bold text-brand-600">{formData.deliveryMethod}</span>
                </div>
              </div>

              {/* Razorpay Gateway Assurance */}
              <div className="p-4 border-2 border-brand-200 bg-brand-50/40 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-brand-500/20">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Razorpay Payment Gateway</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Supports Google Pay, PhonePe, Paytm, All Debit/Credit Cards & NetBanking.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-3.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handlePlaceOrderWithRazorpay}
                  disabled={isProcessing}
                  className="flex-1 py-4 bg-brand-500 hover:bg-brand-600 text-white font-extrabold rounded-2xl text-sm shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-50"
                >
                  {isProcessing ? (
                    <span>Opening Razorpay Gateway...</span>
                  ) : (
                    <>
                      <span>Pay {formatCurrency(formData.deliveryMethod === 'Express Pickup' ? Math.max(0, totalAmount - shippingFee) : totalAmount)} with Razorpay</span>
                      <ShieldCheck className="w-5 h-5 text-white" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Order Summary (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-3xl border border-slate-100 shadow-soft space-y-5">
          <h3 className="text-base font-extrabold text-slate-900">Order Summary ({items.length})</h3>

          {/* Items mini list */}
          <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto pr-1">
            {items.map(item => (
              <div key={item.cartItemId} className="py-2.5 flex items-center justify-between text-xs gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={item.image} alt={item.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                  <div className="truncate">
                    <p className="font-bold text-slate-800 truncate">{item.title}</p>
                    <p className="text-slate-400 text-[11px]">{item.variantInfo} × {item.quantity}</p>
                  </div>
                </div>
                <span className="font-extrabold text-slate-900">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing calculations */}
          <div className="space-y-2 text-xs pt-3 border-t border-slate-100">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Discount ({appliedCoupon?.code})</span>
                <span>-{formatCurrency(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>GST (5%)</span>
              <span className="font-semibold text-slate-900">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee</span>
              <span className="font-semibold text-slate-900">
                {formData.deliveryMethod === 'Express Pickup' || shippingFee === 0 ? (
                  <span className="text-emerald-600 font-bold">FREE</span>
                ) : (
                  formatCurrency(shippingFee)
                )}
              </span>
            </div>
            <div className="flex justify-between text-base font-black text-slate-900 pt-3 border-t border-slate-200">
              <span>Total Payable</span>
              <span className="text-brand-600">
                {formatCurrency(formData.deliveryMethod === 'Express Pickup' ? Math.max(0, totalAmount - shippingFee) : totalAmount)}
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
