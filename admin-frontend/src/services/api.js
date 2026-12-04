import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach Admin Token to every outgoing request if available
apiClient.interceptors.request.use(
  (config) => {
    const saved = localStorage.getItem('freshjuice_admin_user');
    if (saved) {
      try {
        const user = JSON.parse(saved);
        if (user && user.token) {
          config.headers['Authorization'] = `Bearer ${user.token}`;
          config.headers['X-Admin-Token'] = user.token;
        }
      } catch (e) {
        // ignore parse error
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle unauthorized/forbidden
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      console.warn('Unauthorized or Forbidden admin request:', error.response.data);
    }
    const message =
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export const adminApi = {
  // Auth
  login: (credentials) => apiClient.post('/admin/auth/login', credentials),

  // Dashboard & Customers
  getDashboardStats: () => apiClient.get('/admin/dashboard/stats'),
  getCustomers: () => apiClient.get('/admin/customers'),
  getCustomerOrders: (customerId) => apiClient.get(`/admin/customers/${customerId}/orders`),

  // Products
  getAllProducts: () => apiClient.get('/products/all'),
  getAvailableProducts: () => apiClient.get('/products'),
  getPopularProducts: () => apiClient.get('/products/popular'),
  getBestSellers: () => apiClient.get('/products/bestsellers'),
  createProduct: (data) => apiClient.post('/products', data),
  updateProduct: (id, data) => apiClient.put(`/products/${id}`, data),
  deleteProduct: (id) => apiClient.delete(`/products/${id}`),
  toggleProductAvailability: (id) => apiClient.patch(`/products/${id}/toggle-availability`),
  updateProductPrice: (id, price) => apiClient.patch(`/products/${id}/price`, { price }),

  // Categories
  getAllCategories: () => apiClient.get('/categories/all'),
  getActiveCategories: () => apiClient.get('/categories'),
  createCategory: (data) => apiClient.post('/categories', data),
  updateCategory: (id, data) => apiClient.put(`/categories/${id}`, data),
  deleteCategory: (id) => apiClient.delete(`/categories/${id}`),

  // Orders
  getAllOrders: (status) =>
    apiClient.get(status && status !== 'ALL' ? `/admin/orders?status=${encodeURIComponent(status)}` : '/admin/orders'),
  getOrderById: (id) => apiClient.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => apiClient.put(`/admin/orders/${id}/status`, { status }),

  // File Upload
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default apiClient;
