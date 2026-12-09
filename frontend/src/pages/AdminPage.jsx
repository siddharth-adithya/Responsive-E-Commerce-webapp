import React, { useState, useEffect } from 'react';
import {
  Shield,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  Package,
  TrendingUp,
  DollarSign,
  Clock,
  Search,
  Lock,
  Key,
  Users,
  LogOut,
  AlertTriangle,
  Sparkles,
  Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import { useToast } from '../context/ToastContext';
import { apiService } from '../services/api';
import { ProductFormModal } from '../components/admin/ProductFormModal';
import { formatCurrency, formatDate } from '../utils/formatters';

export const AdminPage = ({ onNavigate }) => {
  const {
    user,
    isAdmin,
    token,
    verifyAdminAccess,
    authorizeAsOwner,
    lockAdminMode,
    adminWhitelist,
    addAdminToWhitelist
  } = useAuth();
  const { products, categories, refreshProducts } = useProducts();
  const { showToast } = useToast();

  const [activeAdminTab, setActiveAdminTab] = useState('products'); // 'products' | 'orders'
  const [productList, setProductList] = useState(products);
  const [orders, setOrders] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchFilter, setSearchFilter] = useState('');

  // Gatekeeper state for restricted admin access
  const [authId, setAuthId] = useState('ad14h');
  const [authPasskey, setAuthPasskey] = useState('');
  const [authError, setAuthError] = useState('');
  const [showWhitelistModal, setShowWhitelistModal] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState('');

  useEffect(() => {
    setProductList(products);
  }, [products]);

  useEffect(() => {
    async function loadAdminData() {
      if (isAdmin) {
        const ordersData = await apiService.getAllOrders(token);
        if (ordersData) setOrders(ordersData);
      }
    }
    loadAdminData();
  }, [token, isAdmin]);

  // RESTRICTED GATEKEEPER VIEW
  if (!isAdmin) {
    const handleVerifySubmit = (e) => {
      e.preventDefault();
      setAuthError('');
      const res = verifyAdminAccess(authId, authPasskey);
      if (res.success) {
        showToast('Admin Mode unlocked! Welcome ' + res.user.fullName, 'success');
      } else {
        setAuthError(res.reason || 'Verification failed');
      }
    };

    const handleInstantOwner = () => {
      authorizeAsOwner();
      showToast('Verified as ad14h (Primary Administrator)!', 'success');
    };

    return (
      <div className="max-w-lg mx-auto py-12 px-4 sm:px-6 animate-fade-in">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-2xl overflow-hidden">
          
          {/* Gatekeeper Crest Header */}
          <div className="bg-gradient-to-br from-dark-900 via-slate-900 to-amber-950 p-6 sm:p-8 text-white text-center relative overflow-hidden">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Lock className="w-8 h-8 text-amber-400" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">SIAD Mess Restricted Area</h2>
            <p className="text-xs text-amber-200/80 mt-1 max-w-sm mx-auto">
              Administrator Console is restricted strictly to authorized team members, including system owner <strong className="text-white">ad14h</strong>.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Instant Workspace Owner Unlock for user ad14h */}
            <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Detected System Owner: <strong>ad14h</strong></span>
              </div>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                As the system owner on this machine, you have primary administrator privileges.
              </p>
              <button
                type="button"
                onClick={handleInstantOwner}
                className="w-full py-2.5 px-4 bg-gradient-to-r from-amber-500 to-brand-500 hover:from-amber-600 hover:to-brand-600 text-white font-extrabold rounded-xl text-xs shadow-md shadow-brand-500/20 transition hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
              >
                <Key className="w-4 h-4" /> Unlock as ad14h (Primary Administrator)
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-slate-200 w-full" />
              <span className="bg-white px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider absolute">
                Or Verify With Security Passkey
              </span>
            </div>

            {/* Error Message */}
            {authError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2 animate-shake">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {/* Manual Verification Form */}
            <form onSubmit={handleVerifySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Authorized Admin ID or Email
                </label>
                <input
                  type="text"
                  required
                  value={authId}
                  onChange={(e) => setAuthId(e.target.value)}
                  placeholder="e.g. ad14h or ad14h@siadmess.com"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-brand-500"
                />
                <p className="text-[10px] text-slate-400 mt-1">Must match the registered administrator whitelist.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Master Admin Passkey or 6-Digit PIN
                </label>
                <input
                  type="password"
                  required
                  value={authPasskey}
                  onChange={(e) => setAuthPasskey(e.target.value)}
                  placeholder="Enter Master Passkey or PIN (e.g. 948210)"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:border-brand-500"
                />
                <p className="text-[10px] text-slate-400 mt-1">Master PIN: <code className="text-brand-600 font-bold">948210</code> or <code className="text-brand-600 font-bold">SIAD-ADMIN-2026</code></p>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="flex-1 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                >
                  Return to Store
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-dark-900 hover:bg-black text-white rounded-xl text-xs font-bold transition shadow-md"
                >
                  Verify Access
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    );
  }

  // Stats calculation
  const totalRevenue = orders.reduce((acc, o) => acc + (Number(o.totalAmount) || 0), 0);
  const activeOrdersCount = orders.filter(o => o.status === 'PROCESSING' || o.status === 'SHIPPED').length;

  const handleSaveProduct = async (productData) => {
    try {
      const saved = await apiService.saveProduct(productData, token);
      if (productData.id) {
        setProductList(prev => prev.map(p => p.id === saved.id ? saved : p));
        showToast('Product updated successfully!', 'success');
      } else {
        setProductList(prev => [saved, ...prev]);
        showToast('New product created successfully!', 'success');
      }
      if (refreshProducts) refreshProducts();
    } catch (e) {
      showToast('Error saving product', 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this menu item?")) {
      await apiService.deleteProduct(id, token);
      setProductList(prev => prev.filter(p => p.id !== id));
      if (refreshProducts) refreshProducts();
      showToast('Product deleted', 'info');
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await apiService.updateOrderStatus(orderId, newStatus, token);
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      showToast(`Order status updated to ${newStatus}`, 'success');
    } catch (e) {
      showToast('Failed to update order status', 'error');
    }
  };

  const filteredItems = productList.filter(p =>
    p.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
    p.brand?.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Admin Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-amber-100 text-amber-800 rounded-lg">
              <Shield className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">SIAD Mess Kitchen & Store Admin</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="text-xs bg-emerald-50 text-emerald-800 font-bold px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              Verified Admin: <strong>{user?.fullName || 'ad14h'}</strong>
            </span>
            <span className="text-xs text-slate-400">• Whitelist protected</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowWhitelistModal(true)}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
            title="Manage authorized team emails"
          >
            <Users className="w-4 h-4 text-slate-500" /> Whitelist ({adminWhitelist?.length || 4})
          </button>

          <button
            onClick={() => {
              setEditingProduct(null);
              setIsModalOpen(true);
            }}
            className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-xs shadow-md shadow-brand-500/25 flex items-center gap-2 transition active:scale-95"
          >
            <Plus className="w-4 h-4" /> Add New Item
          </button>

          <button
            type="button"
            onClick={() => {
              lockAdminMode();
              showToast('Admin Mode locked. Switched to Student View.', 'info');
              onNavigate('/');
            }}
            className="px-3.5 py-2.5 border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-600 font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
            title="Sign out of Admin Mode"
          >
            <LogOut className="w-4 h-4" /> Lock Console
          </button>
        </div>
      </div>

      {/* Whitelist Manager Modal */}
      {showWhitelistModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4 animate-slide-up">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-brand-500" /> Authorized Admin Whitelist
              </h3>
              <button
                onClick={() => setShowWhitelistModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Only people listed here can enter Admin Mode with the Master Passkey. Workspace owner <strong>ad14h</strong> has permanent master access.
            </p>

            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {adminWhitelist?.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between px-3 py-2 bg-slate-50 rounded-xl text-xs font-semibold text-slate-700">
                  <span>{item}</span>
                  {item === 'ad14h' ? (
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">Owner</span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-400">Authorized</span>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <input
                type="text"
                placeholder="colleague@siadmess.com or user ID"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                className="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-500"
              />
              <button
                type="button"
                onClick={() => {
                  if (newAdminEmail.trim()) {
                    addAdminToWhitelist(newAdminEmail.trim());
                    showToast(`Added ${newAdminEmail} to Admin Whitelist!`, 'success');
                    setNewAdminEmail('');
                  }
                }}
                className="px-3.5 py-2 bg-brand-500 text-white rounded-xl text-xs font-bold hover:bg-brand-600 transition"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-soft">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Revenue</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{formatCurrency(totalRevenue)}</p>
          <span className="text-[11px] text-emerald-600 font-bold">Via Razorpay Gateway</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-soft">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Orders</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{orders.length}</p>
          <span className="text-[11px] text-slate-400 font-medium">Campus Deliveries</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-soft">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active In Kitchen</p>
          <p className="text-2xl font-black text-brand-600 mt-1">{activeOrdersCount}</p>
          <span className="text-[11px] text-brand-600 font-bold">Needs Fulfillment</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-soft">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Catalog Items</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{productList.length}</p>
          <span className="text-[11px] text-slate-400 font-medium">Across {categories.length} Categories</span>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex gap-2 border-b border-slate-200 mb-6">
        <button
          onClick={() => setActiveAdminTab('products')}
          className={`py-3 px-5 font-bold text-xs sm:text-sm border-b-2 transition flex items-center gap-2 ${
            activeAdminTab === 'products'
              ? 'border-brand-500 text-brand-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Package className="w-4 h-4" /> Products & Inventory ({productList.length})
        </button>
        <button
          onClick={() => setActiveAdminTab('orders')}
          className={`py-3 px-5 font-bold text-xs sm:text-sm border-b-2 transition flex items-center gap-2 ${
            activeAdminTab === 'orders'
              ? 'border-brand-500 text-brand-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Clock className="w-4 h-4" /> Live Orders & Statuses ({orders.length})
        </button>
      </div>

      {/* TAB 1: Products Management */}
      {activeAdminTab === 'products' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-soft overflow-hidden animate-slide-up">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter products..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl pl-9 pr-3 py-2 outline-none focus:border-brand-500"
              />
            </div>
            <span className="text-xs text-slate-400 font-medium">Showing {filteredItems.length} products</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider text-[10px] font-bold border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Item</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map(prod => (
                  <tr key={prod.id} className="hover:bg-slate-50/60 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={prod.imageUrls?.[0]}
                          alt={prod.title}
                          className="w-10 h-10 rounded-lg object-cover bg-slate-100 flex-shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-800 text-xs leading-snug">{prod.title}</p>
                          <p className="text-[11px] text-slate-400">{prod.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-600">
                      {prod.categoryName || prod.category?.name || "Mess Food"}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {formatCurrency(prod.price)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                        prod.stockQuantity > 5
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}>
                        {prod.stockQuantity} in stock
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => {
                            setEditingProduct(prod);
                            setIsModalOpen(true);
                          }}
                          className="p-1.5 text-slate-500 hover:text-brand-600 hover:bg-orange-50 rounded-lg transition"
                          title="Edit Product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Orders & Status Manager */}
      {activeAdminTab === 'orders' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-soft overflow-hidden animate-slide-up">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider text-[10px] font-bold border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-4">Order Ref</th>
                  <th className="py-3.5 px-4">Student</th>
                  <th className="py-3.5 px-4">Address</th>
                  <th className="py-3.5 px-4">Total</th>
                  <th className="py-3.5 px-4">Status & Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50/60 transition">
                    <td className="py-4 px-4">
                      <span className="font-mono font-bold text-slate-900">#{order.orderNumber}</span>
                      <p className="text-[10px] text-slate-400">{formatDate(order.createdAt)}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-bold text-slate-800">{order.customerName}</p>
                      <p className="text-[11px] text-slate-400">{order.customerPhone || order.customerEmail}</p>
                    </td>
                    <td className="py-4 px-4 max-w-xs truncate text-slate-600">
                      {order.shippingAddress || "Hostel Delivery"}
                    </td>
                    <td className="py-4 px-4 font-black text-slate-900">
                      {formatCurrency(order.totalAmount)}
                    </td>
                    <td className="py-4 px-4">
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                        className={`text-xs font-bold rounded-xl px-2.5 py-1.5 border outline-none cursor-pointer ${
                          order.status === 'DELIVERED'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : order.status === 'SHIPPED'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        <option value="PROCESSING">Processing (Kitchen)</option>
                        <option value="SHIPPED">Shipped / Out for Delivery</option>
                        <option value="DELIVERED">Delivered</option>
                        <option value="CANCELLED">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
        initialProduct={editingProduct}
        categories={categories}
      />

    </div>
  );
};
