import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

const CUSTOMER_STORAGE_KEY = 'freshjuice_customer_auth';

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => {
    try {
      const saved = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const persistAuth = (authData) => {
    if (!authData) {
      localStorage.removeItem(CUSTOMER_STORAGE_KEY);
      setCustomer(null);
    } else {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(authData));
      setCustomer(authData);
    }
  };

  // Validate stored customer JWT on startup
  useEffect(() => {
    let active = true;
    const validateSession = async () => {
      if (!customer?.token) {
        if (active) setIsCheckingSession(false);
        return;
      }
      try {
        const profile = await api.getMyProfile();
        if (active && profile) {
          persistAuth({
            ...customer,
            id: profile.id,
            name: profile.name,
            email: profile.email,
            phone: profile.phone,
            role: profile.role,
            createdAt: profile.createdAt,
            totalOrders: profile.totalOrders,
          });
        }
      } catch {
        if (active) {
          persistAuth(null);
        }
      } finally {
        if (active) setIsCheckingSession(false);
      }
    };

    validateSession();
    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password) => {
    const res = await api.login({ email: email.trim(), password });
    if (!res || !res.success || !res.token) {
      throw new Error(res?.message || 'Invalid email or password.');
    }
    if (res.role === 'ROLE_ADMIN' || res.role === 'ADMIN') {
      throw new Error('Please sign in with a customer account.');
    }
    persistAuth(res);
    return res;
  };

  const register = async ({ name, email, phone, password, confirmPassword }) => {
    const res = await api.register({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password,
      confirmPassword,
    });
    if (!res || !res.success || !res.token) {
      throw new Error(res?.message || 'Registration failed.');
    }
    persistAuth(res);
    return res;
  };

  const logout = () => {
    api.logout().catch(() => {});
    persistAuth(null);
  };

  const refreshProfile = async () => {
    const profile = await api.getMyProfile();
    if (profile && customer) {
      const updated = {
        ...customer,
        id: profile.id,
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        role: profile.role,
        createdAt: profile.createdAt,
        totalOrders: profile.totalOrders,
      };
      persistAuth(updated);
      return updated;
    }
    return profile;
  };

  const updateProfile = async (payload) => {
    const profile = await api.updateMyProfile(payload);
    if (profile && customer) {
      const updated = {
        ...customer,
        name: profile.name,
        phone: profile.phone,
        totalOrders: profile.totalOrders,
      };
      persistAuth(updated);
    }
    return profile;
  };

  return (
    <AuthContext.Provider
      value={{
        customer,
        isAuthenticated: !!customer?.token,
        isCheckingSession,
        login,
        register,
        logout,
        refreshProfile,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
