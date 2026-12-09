import React, { useState, useEffect } from 'react';
import { User, Package, MapPin, Clock, Shield, ChevronDown, ChevronUp, Plus, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { formatCurrency, formatDate } from '../utils/formatters';

export const AccountPage = ({ onNavigate, defaultTab = 'orders' }) => {
  const { user, isAdmin, token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [orders, setOrders] = useState([]);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      hostelBlockOrRoom: "Block C, Room 304",
      street: "Srishti / SIAD Campus Road, Yelahanka New Town",
      city: "Bengaluru",
      postalCode: "560064",
      isDefault: true
    }
  ]);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    hostelBlockOrRoom: '',
    street: 'SIAD Campus, Yelahanka New Town',
    city: 'Bengaluru',
    postalCode: '560064'
  });

  useEffect(() => {
    async function loadOrders() {
      const data = await apiService.getMyOrders(token);
      if (data) setOrders(data);
    }
    loadOrders();
  }, [token]);

  const getStatusBadge = (status) => {
    switch (status?.toUpperCase()) {
      case 'DELIVERED':
        return <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-full border border-emerald-200">Delivered</span>;
      case 'SHIPPED':
        return <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-bold text-xs rounded-full border border-blue-200">Out for Campus Delivery</span>;
      case 'CANCELLED':
        return <span className="px-2.5 py-1 bg-rose-50 text-rose-700 font-bold text-xs rounded-full border border-rose-200">Cancelled</span>;
      default:
        return <span className="px-2.5 py-1 bg-amber-50 text-amber-700 font-bold text-xs rounded-full border border-amber-200">Preparing in Kitchen</span>;
    }
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.hostelBlockOrRoom.trim()) return;
    setAddresses([...addresses, { id: Date.now(), ...newAddress, isDefault: false }]);
    setShowAddAddress(false);
    setNewAddress({ hostelBlockOrRoom: '', street: 'SIAD Campus, Yelahanka New Town', city: 'Bengaluru', postalCode: '560064' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Account Hero Card */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-amber-500 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-brand-500/20 flex-shrink-0">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">{user?.fullName}</h1>
              {isAdmin && (
                <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Admin
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{user?.email} • {user?.phone || "+91 91234 56789"}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isAdmin && (
            <button
              onClick={() => onNavigate('/admin')}
              className="py-2.5 px-4 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
            >
              <Shield className="w-4 h-4" /> Admin Console
            </button>
          )}
          <button
            onClick={() => { logout(); onNavigate('/auth'); }}
            className="py-2.5 px-4 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 font-bold text-xs rounded-xl transition"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 mb-6">
        <button
          onClick={() => setActiveTab('orders')}
          className={`py-3 px-5 font-bold text-xs sm:text-sm border-b-2 transition flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'border-brand-500 text-brand-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Package className="w-4 h-4" /> Order History ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('addresses')}
          className={`py-3 px-5 font-bold text-xs sm:text-sm border-b-2 transition flex items-center gap-2 ${
            activeTab === 'addresses'
              ? 'border-brand-500 text-brand-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <MapPin className="w-4 h-4" /> Saved Addresses ({addresses.length})
        </button>
      </div>

      {/* Tab Content: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-4 animate-slide-up">
          {orders.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center">
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="font-bold text-slate-800 text-base">No orders yet</h3>
              <p className="text-xs text-slate-400 mt-1 mb-4">When you place orders for meal boxes or drinks, they appear here.</p>
              <button
                onClick={() => onNavigate('/catalog')}
                className="py-2.5 px-5 bg-brand-500 text-white rounded-xl text-xs font-bold"
              >
                Order Today's Meal
              </button>
            </div>
          ) : (
            orders.map(order => {
              const isExpanded = expandedOrderId === order.id;

              return (
                <div key={order.id} className="bg-white rounded-2xl border border-slate-100 shadow-soft overflow-hidden transition">
                  <div
                    onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50"
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-slate-900 text-sm">
                          #{order.orderNumber}
                        </span>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> Placed on {formatDate(order.createdAt)} • {order.items?.length || 1} items
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <div className="text-right">
                        <p className="text-base font-black text-slate-900">{formatCurrency(order.totalAmount)}</p>
                        <p className="text-[11px] text-emerald-600 font-semibold">{order.paymentStatus || 'PAID'} (Razorpay)</p>
                      </div>
                      {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </div>
                  </div>

                  {/* Expanded Order Items */}
                  {isExpanded && (
                    <div className="bg-slate-50/70 p-5 border-t border-slate-100 space-y-3 animate-slide-up">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Order Items</h4>
                      <div className="divide-y divide-slate-100 bg-white rounded-xl p-3 border border-slate-100">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="py-2.5 flex items-center justify-between text-xs gap-3">
                            <div className="flex items-center gap-3">
                              {item.productImage && (
                                <img src={item.productImage} alt={item.productTitle} className="w-10 h-10 rounded-lg object-cover" />
                              )}
                              <div>
                                <p className="font-bold text-slate-800">{item.productTitle}</p>
                                <p className="text-slate-400 text-[11px]">{item.variantInfo} × {item.quantity}</p>
                              </div>
                            </div>
                            <span className="font-extrabold text-slate-900">{formatCurrency(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between text-xs text-slate-500 pt-2">
                        <span>Delivery Address: <strong className="text-slate-800">{order.shippingAddress || "Campus Delivery"}</strong></span>
                        <span>Fulfillment: <strong className="text-brand-600">{order.deliveryMethod || "Campus Delivery"}</strong></span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab Content: Saved Addresses */}
      {activeTab === 'addresses' && (
        <div className="space-y-4 animate-slide-up">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-sm text-slate-800">Your Campus Delivery Locations</h3>
            <button
              onClick={() => setShowAddAddress(!showAddAddress)}
              className="px-3.5 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Add Location
            </button>
          </div>

          {showAddAddress && (
            <form onSubmit={handleAddAddress} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-soft animate-slide-up">
              <h4 className="font-bold text-xs text-slate-900">Add Hostel / Studio Room</h4>
              <input
                type="text"
                required
                placeholder="Hostel Block & Room or Design Studio (e.g. Block B, Room 201)"
                value={newAddress.hostelBlockOrRoom}
                onChange={(e) => setNewAddress({ ...newAddress, hostelBlockOrRoom: e.target.value })}
                className="w-full text-xs p-2.5 border border-slate-200 rounded-xl"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddAddress(false)}
                  className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-500 text-white rounded-xl text-xs font-bold"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map(addr => (
              <div key={addr.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-soft space-y-1 relative">
                {addr.isDefault && (
                  <span className="absolute top-4 right-4 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Check className="w-3 h-3" /> Default
                  </span>
                )}
                <h4 className="font-black text-sm text-slate-900">{addr.hostelBlockOrRoom}</h4>
                <p className="text-xs text-slate-500">{addr.street}</p>
                <p className="text-xs text-slate-400">{addr.city}, Karnataka {addr.postalCode}</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
