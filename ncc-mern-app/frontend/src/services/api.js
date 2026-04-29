import axios from 'axios';

// Create axios instance
const API = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token to headers
API.interceptors.request.use(
    (config) => {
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

// Response interceptor to handle errors
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid, redirect to login
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Authentication endpoints
export const authAPI = {
    login: (credentials) => API.post('/auth/login', credentials),
    googleAuth: () => {
        window.location.href = `${API.defaults.baseURL}/auth/google`;
    },
    getCurrentUser: () => API.get('/auth/profile'),
    logout: () => API.post('/auth/logout'),
};

// Content endpoints
export const contentAPI = {
    getAllContent: () => API.get('/content'),
    getContentById: (id) => API.get(`/content/${id}`),
    getContentByType: (type) => API.get(`/content/type/${type}`),
    getContentByKey: (key) => API.get(`/content/key/${key}`),
    createContent: (data) => API.post('/content', data),
    updateContent: (id, data) => API.put(`/content/${id}`, data),
    deleteContent: (id) => API.delete(`/content/${id}`),
};

// Admin endpoints
export const adminAPI = {
    getAllAdmins: () => API.get('/admin/users'),
    addAdmin: (data) => API.post('/admin/users', data),
    updateAdmin: (id, data) => API.put(`/admin/users/${id}`, data),
    removeAdmin: (id) => API.delete(`/admin/users/${id}`),
    updateUserRole: (id, data) => API.put(`/admin/role/${id}`, data),
    getUserPermissions: () => API.get('/admin/permissions'),
};

// Upload endpoints
export const uploadAPI = {
    uploadImage: (formData) => API.post('/upload/image', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    }),
    uploadMultipleImages: (formData) => API.post('/upload/images', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    }),
    deleteImage: (publicId) => API.delete(`/upload/image/${publicId}`),
};

export default API;