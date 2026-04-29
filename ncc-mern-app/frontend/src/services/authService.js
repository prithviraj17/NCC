import API, { authAPI } from './api';
import jwt_decode from 'jwt-decode';

// Get user from token
export const getUserFromToken = () => {
    const token = localStorage.getItem('token');
    if (token) {
        try {
            const decoded = jwt_decode(token);
            return decoded;
        } catch (error) {
            console.error('Error decoding token:', error);
            return null;
        }
    }
    return null;
};

// Check if user is authenticated
export const isAuthenticated = () => {
    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
        const decoded = jwt_decode(token);
        const currentTime = Date.now() / 1000;
        return decoded.exp > currentTime;
    } catch (error) {
        console.error('Error checking authentication:', error);
        return false;
    }
};

// Check user role
export const hasRole = (roles) => {
    const user = getUserFromToken();
    if (!user) return false;

    if (Array.isArray(roles)) {
        return roles.includes(user.role);
    }
    return user.role === roles;
};

// Login function
export const login = async (credentials) => {
    try {
        const response = await authAPI.login(credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
};

// Logout function
export const logout = async () => {
    try {
        await authAPI.logout();
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        localStorage.removeItem('token');
        window.location.href = '/login';
    }
};

// Get current user
export const getCurrentUser = async () => {
    try {
        const response = await authAPI.getCurrentUser();
        return response.data;
    } catch (error) {
        console.error('Get current user error:', error);
        throw error;
    }
};

// Check if token is expired
export const isTokenExpired = () => {
    const token = localStorage.getItem('token');
    if (!token) return true;

    try {
        const decoded = jwt_decode(token);
        const currentTime = Date.now() / 1000;
        return decoded.exp < currentTime;
    } catch (error) {
        console.error('Error checking token expiration:', error);
        return true;
    }
};

// Refresh token (if needed)
export const refreshToken = async () => {
    // In our implementation, we'll rely on the session cookie for Google OAuth
    // If the token expires, the user will need to log in again
    if (isTokenExpired()) {
        logout();
        return null;
    }

    return localStorage.getItem('token');
};