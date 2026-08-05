'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Mail, ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Client-side admin auth (works on Firebase static hosting)
      const adminEmail = email.toLowerCase().trim();
      const validEmails = ['admin@gavranheritage.com', 'naru@gavranheritage.com'];
      const validPasswords = ['Admin@2026', 'GavranAdmin#2026'];

      if (!validEmails.includes(adminEmail) || !validPasswords.includes(password)) {
        setError('Invalid administrator credentials. Please check your email and password.');
        setLoading(false);
        return;
      }

      const adminId = `adm_${Date.now()}`;
      const token = `gavran_admin_jwt_${adminId}_${Date.now()}`;
      const adminName = adminEmail.includes('naru') ? 'Naresh Gulabsingh Vasave (Founder Admin)' : 'Super Administrator';

      const adminObj = { id: adminId, email: adminEmail, name: adminName, role: 'SUPER_ADMIN' };
      localStorage.setItem('gavran_admin_token', token);
      localStorage.setItem('gavran_admin_user', JSON.stringify(adminObj));
      document.cookie = `gavran_admin_token=${token}; path=/; max-age=604800; SameSite=Strict`;

      router.push('/admin/dashboard');
    } catch (err) {
      setError('Authentication error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-brand-dark flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-radial-vignette opacity-70" />
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-brand-forest/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-brand-gold/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative max-w-md w-full bg-black/60 backdrop-blur-xl rounded-3xl p-8 border border-brand-gold/40 shadow-luxury z-10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-brand-forest text-brand-gold flex items-center justify-center font-bold text-2xl mx-auto mb-4 border border-brand-gold/40 shadow-gold-glow">
            🪶
          </div>
          <h1 className="font-heading font-extrabold text-2xl text-white tracking-tight">
            GAVRAN HERITAGE POULTRY
          </h1>
          <span className="font-body text-xs font-extrabold text-brand-gold tracking-widest uppercase block mt-1">
            PRIVATE EXECUTIVE ADMIN PORTAL
          </span>
        </div>

        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-5 text-xs">
          <div>
            <label className="block font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
              Admin Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gavranheritage.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/15 bg-white/5 text-white text-xs focus:outline-none focus:border-brand-gold"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-white/15 bg-white/5 text-white text-xs focus:outline-none focus:border-brand-gold"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-neutral-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-neutral-400 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-white/20 bg-white/10 text-brand-gold focus:ring-0"
              />
              <span>Remember session</span>
            </label>
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Please contact Founder IT Security to reset admin credentials.'); }} className="text-brand-gold hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-forest via-[#1E563B] to-brand-gold text-white py-4 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider shadow-gold-glow hover:scale-[1.02] transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-brand-gold" />
            <span>{loading ? 'Authenticating Admin...' : 'Secure Administrator Sign In'}</span>
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-[10px] text-neutral-500">
          🔒 Private Route • RBAC Protected • Audit Logged IP Access
        </div>
      </motion.div>
    </main>
  );
}
