'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, User, Lock, ShieldCheck, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import Image from 'next/image';

export const CustomerAuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authMode,
    setAuthMode,
    loginCustomer,
    registerCustomer,
    loading,
    error,
    clearError,
  } = useAuth();

  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [buyerType, setBuyerType] = useState('HOUSEHOLD');

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'login') {
      await loginCustomer(mobileNumber, password);
    } else {
      await registerCustomer(fullName, mobileNumber, password, buyerType);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative max-w-md w-full bg-white dark:bg-brand-dark rounded-3xl p-6 sm:p-8 border border-brand-gold/40 shadow-luxury overflow-hidden"
      >
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <div className="w-12 h-12 rounded-full border border-brand-gold/40 overflow-hidden shadow-luxury shrink-0">
            <Image
              src="/logo.png"
              alt="Gavran Heritage Logo"
              width={48}
              height={48}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div>
            <h3 className="font-heading font-extrabold text-xl text-brand-forest dark:text-white">
              {authMode === 'login' ? 'Customer Login' : 'Create Customer Account'}
            </h3>
            <span className="font-body text-xs text-brand-gold font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Secure 256-Bit Encrypted Portal
            </span>
          </div>
        </div>

        {/* Mode Toggle Buttons */}
        <div className="grid grid-cols-2 gap-2 mb-6 bg-brand-ivory dark:bg-brand-deep p-1 rounded-2xl border border-neutral-200 dark:border-neutral-800">
          <button
            type="button"
            onClick={() => { clearError(); setAuthMode('login'); }}
            className={`py-2 rounded-xl text-xs font-heading font-bold uppercase transition-all ${
              authMode === 'login'
                ? 'bg-brand-forest text-brand-gold shadow-sm'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => { clearError(); setAuthMode('register'); }}
            className={`py-2 rounded-xl text-xs font-heading font-bold uppercase transition-all ${
              authMode === 'register'
                ? 'bg-brand-forest text-brand-gold shadow-sm'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Registration Full Name Field */}
          {authMode === 'register' && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Vikram Patil"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold"
                />
              </div>
            </motion.div>
          )}

          {/* Mobile Number Field */}
          <div>
            <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">
              10-Digit Mobile Number *
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 font-bold text-neutral-500 text-xs">+91</span>
              <input
                type="tel"
                required
                maxLength={10}
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                placeholder="9876543210"
                className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs font-semibold text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">
              Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                minLength={4}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold"
              />
            </div>
          </div>

          {/* Customer Type Selector on Register */}
          {authMode === 'register' && (
            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">
                Customer Category
              </label>
              <select
                value={buyerType}
                onChange={(e) => setBuyerType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold"
              >
                <option value="HOUSEHOLD">Household Consumer</option>
                <option value="RESTAURANT">Restaurant / Hotel</option>

                <option value="WHOLESALER">Wholesaler / Trader</option>
                <option value="RETAIL_SHOP">Retail Meat Shop</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-forest to-brand-gold text-white py-3.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider shadow-gold-glow hover:scale-[1.02] transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <span>{authMode === 'login' ? 'Login to Account' : 'Complete Registration'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => { clearError(); setAuthMode(authMode === 'login' ? 'register' : 'login'); }}
            className="text-xs text-brand-gold font-bold hover:underline"
          >
            {authMode === 'login' ? "Don't have an account? Click here to Register" : 'Already registered? Click here to Login'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
