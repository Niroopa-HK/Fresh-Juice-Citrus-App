// Base API Configuration for Fresh Juice & Cafe Shop
const API_BASE_URL = 'http://localhost:8080/api';

function getStoredToken(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.token || null;
  } catch {
    return null;
  }
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const defaultHeaders = {};

  if (!(options.body instanceof FormData)) {
    defaultHeaders['Content-Type'] = 'application/json';
  }

  const { authType, ...fetchOptions } = options;

  if (authType === 'customer') {
    const customerToken = getStoredToken('freshjuice_customer_auth');
    if (customerToken) {
      defaultHeaders['Authorization'] = `Bearer ${customerToken}`;
    }
  }

  const config = {
    ...fetchOptions,
    headers: {
      ...defaultHeaders,
      ...fetchOptions.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const msg = errorData.message || errorData.error || `Request failed with status ${response.status}`;
      const err = new Error(msg);
      err.status = response.status;
      throw err;
    }
    if (response.status === 204) return null;
    return await response.json();
  } catch (error) {
    console.error(`API Error on ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  // Categories (Public reads)
  getCategories: () => request('/categories'),

  // Products (Public reads)
  getProducts: () => request('/products'),
  getPopularProducts: () => request('/products/popular'),
  getBestSellers: () => request('/products/bestsellers'),
  getProductsByCategory: (catId) => request(`/products/category/${catId}`),
  searchProducts: (q) => request(`/products/search?q=${encodeURIComponent(q)}`),

  // Customer Authentication & Profile
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => request('/auth/logout', { method: 'POST', authType: 'customer' }),
  getMyProfile: () => request('/customers/me', { authType: 'customer' }),
  updateMyProfile: (payload) =>
    request('/customers/me', { method: 'PUT', body: JSON.stringify(payload), authType: 'customer' }),
  changeMyPassword: (payload) =>
    request('/customers/me/password', { method: 'PUT', body: JSON.stringify(payload), authType: 'customer' }),

  // Customer Orders (Authenticated)
  createOrder: (orderData) =>
    request('/orders', { method: 'POST', body: JSON.stringify(orderData), authType: 'customer' }),
  getMyOrders: () => request('/orders/my-orders', { authType: 'customer' }),
  getOrderById: (id) => request(`/orders/${id}`, { authType: 'customer' }),
  getOrderByNumber: (orderNumber) =>
    request(`/orders/number/${encodeURIComponent(orderNumber)}`, { authType: 'customer' }),
  getOrdersByPhone: (phone) =>
    request(`/orders/phone/${encodeURIComponent(phone)}`, { authType: 'customer' }),
};
