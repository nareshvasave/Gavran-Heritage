'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  registerCustomerInFirestore,
  loginCustomerInFirestore,
  getCustomerProfile,
  getCustomerOrders,
} from '@/lib/client/firebaseOrders';

export interface CustomerUser {
  id: string;
  name: string;
  phone: string;
  buyerType?: string;
  profilePhoto?: string;
  orderCount?: number;
}

interface AuthContextType {
  customer: CustomerUser | null;
  token: string | null;
  isAuthModalOpen: boolean;
  authMode: 'login' | 'register';
  loading: boolean;
  error: string | null;
  setIsAuthModalOpen: (open: boolean) => void;
  setAuthMode: (mode: 'login' | 'register') => void;
  registerCustomer: (name: string, phone: string, password: string, buyerType?: string) => Promise<boolean>;
  loginCustomer: (phone: string, password: string) => Promise<boolean>;
  logoutCustomer: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customer, setCustomer] = useState<CustomerUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = () => setError(null);

  // Restore Customer Session on mount / refresh from localStorage
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('gavran_customer');
      const savedToken = localStorage.getItem('gavran_customer_token');
      if (savedUser && savedToken) {
        setCustomer(JSON.parse(savedUser));
        setToken(savedToken);
      }
    } catch (err) {
      console.error('Session restoration failed:', err);
    }
  }, []);

  const registerCustomer = async (name: string, phone: string, password: string, buyerType = 'HOUSEHOLD'): Promise<boolean> => {
    setError(null);
    setLoading(true);

    try {
      const result = await registerCustomerInFirestore(name, phone, password, buyerType);

      if (!result.success) {
        setError(result.error || 'Registration failed.');
        setLoading(false);
        return false;
      }

      const cleanedPhone = phone.replace(/\D/g, '');
      const generatedToken = `token_${Date.now()}_${cleanedPhone}`;
      const userObj: CustomerUser = {
        id: result.customer?.id || `cust_${cleanedPhone}`,
        name: name.trim(),
        phone: cleanedPhone,
        buyerType,
      };

      setCustomer(userObj);
      setToken(generatedToken);
      localStorage.setItem('gavran_customer', JSON.stringify(userObj));
      localStorage.setItem('gavran_customer_token', generatedToken);
      setIsAuthModalOpen(false);
      setLoading(false);
      return true;
    } catch (err: any) {
      setError(err.message || 'Network error during registration.');
      setLoading(false);
      return false;
    }
  };

  const loginCustomer = async (phone: string, password: string): Promise<boolean> => {
    setError(null);
    setLoading(true);

    try {
      const result = await loginCustomerInFirestore(phone, password);

      if (!result.success) {
        setError(result.error || 'Login failed.');
        setLoading(false);
        return false;
      }

      const cleanedPhone = phone.replace(/\D/g, '');
      const generatedToken = `token_${Date.now()}_${cleanedPhone}`;
      const userObj: CustomerUser = {
        id: result.customer?.id || `cust_${cleanedPhone}`,
        name: result.customer?.name || 'Gavran Customer',
        phone: cleanedPhone,
        buyerType: result.customer?.buyerType || 'HOUSEHOLD',
      };

      setCustomer(userObj);
      setToken(generatedToken);
      localStorage.setItem('gavran_customer', JSON.stringify(userObj));
      localStorage.setItem('gavran_customer_token', generatedToken);
      setIsAuthModalOpen(false);
      setLoading(false);
      return true;
    } catch (err: any) {
      setError(err.message || 'Network error during login.');
      setLoading(false);
      return false;
    }
  };

  const logoutCustomer = async () => {
    setCustomer(null);
    setToken(null);
    localStorage.removeItem('gavran_customer');
    localStorage.removeItem('gavran_customer_token');
  };

  return (
    <AuthContext.Provider
      value={{
        customer,
        token,
        isAuthModalOpen,
        authMode,
        loading,
        error,
        setIsAuthModalOpen,
        setAuthMode,
        registerCustomer,
        loginCustomer,
        logoutCustomer,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
