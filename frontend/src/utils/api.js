import axios from 'axios';

// API base URL
const API_BASE_URL = 'http://localhost:8000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for JWT auth
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for token refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            const refreshToken = localStorage.getItem('refreshToken');
            if (refreshToken) {
                try {
                    const response = await axios.post(`${API_BASE_URL}/users/auth/refresh/`, {
                        refresh: refreshToken
                    });

                    localStorage.setItem('accessToken', response.data.access);
                    originalRequest.headers.Authorization = `Bearer ${response.data.access}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    // Refresh failed, clear tokens
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('refreshToken');
                }
            }
        }

        return Promise.reject(error);
    }
);

// ============================================================================
// Watch API
// ============================================================================

export const watchAPI = {
    getAll: (params = {}) => api.get('/watches/', { params }),
    getBySlug: (slug) => api.get(`/watches/${slug}/`),
    getCollections: () => api.get('/collections/'),
    getCollection: (slug) => api.get(`/collections/${slug}/`),
    getFilterOptions: () => api.get('/watches/filter_options/'),
};

// ============================================================================
// Auth API
// ============================================================================

export const authAPI = {
    login: (username, password) => api.post('/users/auth/login/', { username, password }),
    register: (data) => api.post('/users/auth/register/', data),
    getProfile: () => api.get('/users/me/'),
    updateProfile: (data) => api.put('/users/me/', data),
};

// ============================================================================
// Cart API
// ============================================================================

export const cartAPI = {
    get: () => api.get('/cart/'),
    addItem: (watchId, quantity = 1) => api.post('/cart/items/', { watch_id: watchId, quantity }),
    removeItem: (itemId) => api.delete(`/cart/items/${itemId}/`),
    updateItem: (itemId, quantity) => api.patch(`/cart/items/${itemId}/update/`, { quantity }),
};

// ============================================================================
// Wishlist API
// ============================================================================

export const wishlistAPI = {
    get: () => api.get('/wishlist/'),
    addItem: (watchId) => api.post('/wishlist/items/', { watch_id: watchId }),
    removeItem: (itemId) => api.delete(`/wishlist/items/${itemId}/`),
};

// ============================================================================
// Order API
// ============================================================================

export const orderAPI = {
    getAll: () => api.get('/orders/'),
    getById: (id) => api.get(`/orders/${id}/`),
    create: (shippingData) => api.post('/orders/', shippingData),
};

// ============================================================================
// Contact API
// ============================================================================

export const contactAPI = {
    submit: (data) => api.post('/contact/', data),
};

export default api;
