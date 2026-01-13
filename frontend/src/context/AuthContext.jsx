import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Configure axios defaults
    // Proxy is handled in vite.config.js
    axios.defaults.baseURL = '/api';
    axios.defaults.withCredentials = true;

    useEffect(() => {
        const checkUserLoggedIn = async () => {
            // In a real app, we might have a /me endpoint or just check local storage if we used tokens there.
            // Since we use httpOnly cookies, we can't check variable directly, but we can try to fetch user profile or persist state if we had a /me endpoint.
            // For this MVP, we will rely on user login response. 
            // Ideally, we should add a /users/profile endpoint to backend to fetch current user on load.
            // Let's assume we do that later. For now, we start as null (logged out).
            // Wait, if we reload, we lose user state. We NEED a persistence check.
            // I'll add a checkUser persistence logic if I had the endpoint.
            // I will add a 'check-auth' endpoint or just try to access a protected route?
            // Better: Store user info in localStorage (non-sensitive) or fetch from API.
            // Let's store user info in localStorage for persistence across refreshes for now (simple MERN pattern).
            const storedUser = localStorage.getItem('userInfo');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
            setLoading(false);
        };

        checkUserLoggedIn();
    }, []);

    const register = async (userData) => {
        try {
            const { data } = await axios.post('/auth/register', userData);
            setUser(data);
            localStorage.setItem('userInfo', JSON.stringify(data));
            return data;
        } catch (error) {
            console.error("Registration Error:", error);
            const message = error.response?.data?.message || error.message || 'Registration failed';
            throw message;
        }
    };

    const login = async (email, password) => {
        try {
            const { data } = await axios.post('/auth/login', { email, password });
            setUser(data);
            localStorage.setItem('userInfo', JSON.stringify(data));
            return data;
        } catch (error) {
            throw error.response?.data?.message || 'Login failed';
        }
    };

    const logout = async () => {
        try {
            await axios.post('/auth/logout');
            setUser(null);
            localStorage.removeItem('userInfo');
        } catch (error) {
            console.error('Logout error', error);
        }
    };

    const switchMode = async () => {
        try {
            const { data } = await axios.post('/auth/switch-mode');
            setUser(data);
            localStorage.setItem('userInfo', JSON.stringify(data));
        } catch (error) {
            console.error("Switch mode failed", error);
            throw error;
        }
    }

    const value = {
        user,
        loading,
        register,
        login,
        logout,
        switchMode
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
