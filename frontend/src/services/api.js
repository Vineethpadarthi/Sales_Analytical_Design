import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

// Analytics API
export const analyticsAPI = {
  generateReport: (data) => api.post('/analytics/generate', data),
  getReports: (params) => api.get('/analytics/reports', { params }),
  getReportById: (id) => api.get(`/analytics/reports/${id}`),
  getSalesTrends: (params) => api.get('/analytics/trends/sales', { params }),
  getCustomerTrends: (params) => api.get('/analytics/trends/customers', { params }),
  deleteReport: (id) => api.delete(`/analytics/reports/${id}`),
};

// Orders API
export const ordersAPI = {
  getOrders: (params) => api.get('/orders', { params }),
  getOrderStats: (params) => api.get('/orders/stats', { params }),
  getOrderById: (id) => api.get(`/orders/${id}`),
};

// Customers API
export const customersAPI = {
  getCustomers: (params) => api.get('/customers', { params }),
  getCustomerStats: () => api.get('/customers/stats'),
  getCustomerById: (id) => api.get(`/customers/${id}`),
};

// Products API
export const productsAPI = {
  getProducts: (params) => api.get('/products', { params }),
  getProductStats: () => api.get('/products/stats'),
  getProductById: (id) => api.get(`/products/${id}`),
};

// Health check
export const healthAPI = {
  check: () => api.get('/health'),
};

export default api;
