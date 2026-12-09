import { MOCK_CATEGORIES, MOCK_PRODUCTS, MOCK_USER, MOCK_ADMIN_USER, MOCK_DEFAULT_ADDRESS } from './mockData';

const BASE_URL = import.meta.env?.VITE_API_BASE_URL || '/api';

// Helper for fetch with timeout
async function fetchWithTimeout(resource, options = {}) {
  const { timeout = 3000 } = options;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(resource, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

// In-memory mock storage fallback with localStorage persistence for offline / preview testing
function getInitialProducts() {
  try {
    const saved = localStorage.getItem('siad_products_state');
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return [...MOCK_PRODUCTS];
}

function persistProducts(list) {
  try {
    localStorage.setItem('siad_products_state', JSON.stringify(list));
  } catch (e) {}
}

let localProducts = getInitialProducts();
let localOrders = [
  {
    id: 101,
    orderNumber: "SIAD-261120-4821",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    totalAmount: 430,
    subtotal: 415,
    tax: 15,
    shippingFee: 0,
    status: "DELIVERED",
    paymentStatus: "PAID",
    paymentMethod: "RAZORPAY",
    deliveryMethod: "Standard Campus Delivery",
    items: [
      {
        id: 1,
        productId: 1,
        productTitle: "SIAD Royal Thali Meal Box",
        price: 220,
        quantity: 1,
        variantInfo: "Standard Thali",
        productImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80"
      },
      {
        id: 2,
        productId: 6,
        productTitle: "Avocado & Chili Flake Sourdough Toast",
        price: 195,
        quantity: 1,
        variantInfo: "Original Vegan",
        productImage: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&auto=format&fit=crop&q=80"
      }
    ]
  }
];

export const apiService = {
  // Categories
  async getCategories() {
    try {
      const res = await fetchWithTimeout(`${BASE_URL}/categories`, { timeout: 2000 });
      if (res.ok) return await res.json();
    } catch (e) {
      // Fallback
    }
    return MOCK_CATEGORIES;
  },

  // Products
  async getProducts(params = {}) {
    const query = new URLSearchParams();
    if (params.categoryId) query.append('categoryId', params.categoryId);
    if (params.search) query.append('search', params.search);
    if (params.sortBy) query.append('sortBy', params.sortBy);
    if (params.inStock !== undefined) query.append('inStock', params.inStock);
    if (params.minPrice) query.append('minPrice', params.minPrice);
    if (params.maxPrice) query.append('maxPrice', params.maxPrice);
    if (params.page !== undefined) query.append('page', params.page);
    if (params.size) query.append('size', params.size);

    try {
      const res = await fetchWithTimeout(`${BASE_URL}/products?${query.toString()}`, { timeout: 2000 });
      if (res.ok) {
        const data = await res.json();
        return data.content ? data.content : data;
      }
    } catch (e) {
      // Fallback to local filter
    }

    // Client mock filter
    let filtered = [...localProducts];
    if (params.categoryId) {
      filtered = filtered.filter(p => p.categoryId === Number(params.categoryId));
    }
    if (params.categorySlug) {
      filtered = filtered.filter(p => p.categorySlug === params.categorySlug);
    }
    if (params.search) {
      const s = params.search.toLowerCase();
      filtered = filtered.filter(p => p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s) || p.brand.toLowerCase().includes(s));
    }
    if (params.minPrice) {
      filtered = filtered.filter(p => p.price >= Number(params.minPrice));
    }
    if (params.maxPrice) {
      filtered = filtered.filter(p => p.price <= Number(params.maxPrice));
    }
    if (params.inStock) {
      filtered = filtered.filter(p => p.inStock);
    }
    if (params.rating) {
      filtered = filtered.filter(p => p.rating >= Number(params.rating));
    }

    // Sort
    if (params.sortBy === 'price_asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (params.sortBy === 'price_desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (params.sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (params.sortBy === 'newest') {
      filtered.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
    }

    return filtered;
  },

  async getProductBySlugOrId(identifier) {
    try {
      const res = await fetchWithTimeout(`${BASE_URL}/products/slug/${identifier}`, { timeout: 2000 });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    return localProducts.find(p => p.slug === identifier || p.id === Number(identifier)) || localProducts[0];
  },

  // Auth
  async login(email, password) {
    try {
      const res = await fetchWithTimeout(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        timeout: 3000
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // Mock fallback
    }

    // Client mock auth
    if (email.toLowerCase().includes('admin')) {
      return {
        token: "mock_jwt_token_admin_987",
        tokenType: "Bearer",
        user: MOCK_ADMIN_USER
      };
    }
    return {
      token: "mock_jwt_token_user_123",
      tokenType: "Bearer",
      user: {
        ...MOCK_USER,
        email: email,
        fullName: email.split('@')[0].replace('.', ' ').toUpperCase() || "Valued Student"
      }
    };
  },

  async register(data) {
    try {
      const res = await fetchWithTimeout(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        timeout: 3000
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // Mock fallback
    }

    return {
      token: "mock_jwt_token_user_registered",
      tokenType: "Bearer",
      user: {
        id: Date.now(),
        fullName: data.fullName,
        email: data.email,
        phone: data.phone || "",
        role: "ROLE_USER"
      }
    };
  },

  // Orders
  async createOrder(orderData, token) {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetchWithTimeout(`${BASE_URL}/orders`, {
        method: 'POST',
        headers,
        body: JSON.stringify(orderData),
        timeout: 4000
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // Mock fallback
    }

    const orderNumber = "SIAD-" + new Date().toISOString().slice(2, 10).replace(/-/g, '') + "-" + Math.floor(1000 + Math.random() * 9000);
    const newOrder = {
      id: Date.now(),
      orderNumber,
      createdAt: new Date().toISOString(),
      customerName: orderData.customerName || "Valued Student",
      customerEmail: orderData.customerEmail,
      customerPhone: orderData.customerPhone,
      shippingAddress: orderData.shippingAddress,
      deliveryMethod: orderData.deliveryMethod,
      items: orderData.items,
      subtotal: orderData.subtotal,
      tax: orderData.tax,
      shippingFee: orderData.shippingFee,
      discount: orderData.discount || 0,
      totalAmount: orderData.totalAmount,
      status: "PROCESSING",
      paymentMethod: orderData.paymentMethod || "RAZORPAY",
      paymentStatus: "PAID",
      razorpayOrderId: "order_rzp_mock_" + Math.random().toString(36).substring(2, 9),
      razorpayPaymentId: "pay_rzp_mock_" + Math.random().toString(36).substring(2, 9)
    };

    localOrders.unshift(newOrder);
    return newOrder;
  },

  async getMyOrders(token) {
    try {
      const res = await fetchWithTimeout(`${BASE_URL}/orders/my-orders`, {
        headers: { 'Authorization': `Bearer ${token}` },
        timeout: 2000
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // Mock fallback
    }
    return localOrders;
  },

  // Admin APIs
  async getAllOrders(token) {
    try {
      const res = await fetchWithTimeout(`${BASE_URL}/admin/orders`, {
        headers: { 'Authorization': `Bearer ${token}` },
        timeout: 2000
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // Fallback
    }
    return localOrders;
  },

  async updateOrderStatus(orderId, status, token) {
    try {
      const res = await fetchWithTimeout(`${BASE_URL}/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status }),
        timeout: 2000
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // Fallback
    }

    localOrders = localOrders.map(o => o.id === orderId ? { ...o, status } : o);
    return localOrders.find(o => o.id === orderId);
  },

  async saveProduct(productData, token) {
    try {
      const isEdit = Boolean(productData.id);
      const url = isEdit ? `${BASE_URL}/admin/products/${productData.id}` : `${BASE_URL}/admin/products`;
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetchWithTimeout(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(productData),
        timeout: 3000
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // Fallback
    }

    if (productData.id) {
      localProducts = localProducts.map(p => p.id === productData.id ? { ...p, ...productData } : p);
      persistProducts(localProducts);
      return productData;
    } else {
      const newP = {
        ...productData,
        id: Date.now(),
        slug: productData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(Math.random() * 1000),
        rating: 5.0,
        reviewCount: 1,
        inStock: Number(productData.stockQuantity) > 0,
        variants: productData.variants || [{ id: Date.now() + 1, name: "Standard", optionValue: "Default", priceDelta: 0, stock: productData.stockQuantity }]
      };
      localProducts.unshift(newP);
      persistProducts(localProducts);
      return newP;
    }
  },

  async deleteProduct(productId, token) {
    try {
      const res = await fetchWithTimeout(`${BASE_URL}/admin/products/${productId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
        timeout: 2000
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // Fallback
    }
    localProducts = localProducts.filter(p => p.id !== productId);
    persistProducts(localProducts);
    return { success: true };
  }
};
