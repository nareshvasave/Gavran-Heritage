'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { usePortal } from '@/context/PortalContext';
import { useAuth } from '@/context/AuthContext';
import { enterpriseTranslations } from '@/data/enterpriseTranslations';
import {
  ShoppingBag,
  User,
  Globe,
  Sun,
  Moon,
  MessageCircle,
  Menu,
  X,
  Users,
  LogOut,
  ChevronDown,
  Zap,
  TrendingUp,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { totalItems, setIsCartOpen } = useCart();
  const { setIsCustomerDashboardOpen, setIsPartnerRegistrationOpen } = usePortal();
  const { customer, setIsAuthModalOpen, logoutCustomer } = useAuth();

  const t = enterpriseTranslations[language].nav;
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const [shopDropdown, setShopDropdown] = useState(false);
  const aboutTimer = useRef<NodeJS.Timeout | null>(null);
  const shopTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Delayed dropdown close to allow moving to dropdown
  const openAbout = () => { if (aboutTimer.current) clearTimeout(aboutTimer.current); setAboutDropdown(true); };
  const closeAbout = () => { aboutTimer.current = setTimeout(() => setAboutDropdown(false), 120); };
  const openShop = () => { if (shopTimer.current) clearTimeout(shopTimer.current); setShopDropdown(true); };
  const closeShop = () => { shopTimer.current = setTimeout(() => setShopDropdown(false), 120); };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">

      {/* ── Ticker Bar ── */}
      <div className="relative overflow-hidden" style={{ background: 'rgba(6,16,11,0.88)', backdropFilter: 'blur(16px)' }}>
        <div className="max-w-[1440px] 2xl:max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12 h-9 flex items-center justify-between gap-4 text-[10px] font-label font-semibold tracking-wider">
          {/* Live Price Marquee */}
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)] animate-pulse" />
              <span className="text-white/60 uppercase tracking-widest text-[9px]">Live</span>
            </div>
            <div className="flex items-center gap-3 text-brand-gold/90">
              <span className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                Gavrani Live: <span className="text-brand-goldLight font-black">₹420/kg</span>
              </span>
              <span className="text-white/20">·</span>
              <span>Curry Cut: <span className="text-white font-bold">₹480/kg</span></span>
              <span className="text-white/20">·</span>
              <span>Organic Eggs: <span className="text-white font-bold">₹180/doz</span></span>
            </div>
          </div>
          {/* CTA strip */}
          <div className="hidden md:flex items-center gap-4">
            <span className="text-brand-gold/70 italic">&ldquo;Built by the Adivasi community. Trusted by everyone.&rdquo;</span>
            <button
              onClick={() => setIsPartnerRegistrationOpen(true)}
              className="flex items-center gap-1 text-brand-goldLight hover:text-white transition-colors font-black text-[9px] uppercase tracking-widest"
            >
              <Zap className="w-2.5 h-2.5" />
              Join Network
            </button>
          </div>
        </div>
        {/* Gold accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />
      </div>

      {/* ── Main Navigation ── */}
      <nav
        className={`relative transition-all duration-500 ${
          scrolled
            ? 'glass-nav scrolled py-3'
            : 'glass-nav py-4'
        }`}
      >
        {/* Scroll Progress */}
        <div
          className="scroll-progress-bar absolute top-0 left-0 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-[1440px] 2xl:max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4">

            {/* ── Brand Logo ── */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="relative w-11 h-11 rounded-full flex items-center justify-center border border-brand-gold/60 overflow-hidden shadow-[0_0_12px_rgba(212,160,23,0.3)] transition-all duration-300 group-hover:border-brand-gold group-hover:shadow-gold-glow-sm group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="Gavran Heritage Poultry Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover rounded-full"
                  priority
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading font-black text-sm sm:text-base text-white uppercase tracking-[0.12em] drop-shadow-sm group-hover:text-brand-goldLight transition-colors duration-300">
                  {t.brandName}
                </span>
                <span className="font-label text-[8px] tracking-[0.22em] font-bold text-brand-gold/70 uppercase mt-0.5">
                  COMMUNITY ENTERPRISE
                </span>
              </div>
            </Link>

            {/* ── Desktop Nav Links ── */}
            <nav className="hidden xl:flex items-center gap-1 font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-white/70">

              <Link href="/" className="px-3 py-2 rounded-lg hover:text-white hover:bg-white/8 transition-all duration-200">Home</Link>

              {/* About Dropdown */}
              <div className="relative" onMouseEnter={openAbout} onMouseLeave={closeAbout}>
                <Link href="/about" className="flex items-center gap-1 px-3 py-2 rounded-lg hover:text-white hover:bg-white/8 transition-all duration-200">
                  About <ChevronDown className={`w-3 h-3 text-brand-gold/60 transition-transform duration-200 ${aboutDropdown ? 'rotate-180' : ''}`} />
                </Link>
                {aboutDropdown && (
                  <div
                    className="animate-slide-down absolute top-full left-0 mt-2 w-52 rounded-2xl p-1.5 z-50"
                    style={{
                      background: 'rgba(8,20,14,0.92)',
                      backdropFilter: 'blur(40px)',
                      border: '1px solid rgba(212,160,23,0.2)',
                      boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 20px rgba(212,160,23,0.08)',
                    }}
                    onMouseEnter={openAbout} onMouseLeave={closeAbout}
                  >
                    {[
                      { href: '/about', label: 'About Overview', sub: 'Our story & heritage' },
                      { href: '/leadership', label: 'Executive Team', sub: 'Founder & leadership' },
                      { href: '/about#story', label: 'Our Story', sub: 'Panbari origins' },
                      { href: '/impact', label: 'Community Impact', sub: '350+ Adivasi families' },
                    ].map(item => (
                      <Link key={item.href} href={item.href}
                        className="flex flex-col px-3 py-2.5 rounded-xl hover:bg-brand-gold/10 transition-all group/item"
                        onClick={() => setAboutDropdown(false)}
                      >
                        <span className="font-heading font-bold text-[11px] text-white group-hover/item:text-brand-goldLight transition-colors">{item.label}</span>
                        <span className="text-[9px] text-white/40 font-label mt-0.5">{item.sub}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Shop Dropdown */}
              <div className="relative" onMouseEnter={openShop} onMouseLeave={closeShop}>
                <Link href="/shop" className="flex items-center gap-1 px-3 py-2 rounded-lg hover:text-white hover:bg-white/8 transition-all duration-200">
                  Shop <ChevronDown className={`w-3 h-3 text-brand-gold/60 transition-transform duration-200 ${shopDropdown ? 'rotate-180' : ''}`} />
                </Link>
                {shopDropdown && (
                  <div
                    className="animate-slide-down absolute top-full left-0 mt-2 w-56 rounded-2xl p-1.5 z-50"
                    style={{
                      background: 'rgba(8,20,14,0.92)',
                      backdropFilter: 'blur(40px)',
                      border: '1px solid rgba(212,160,23,0.2)',
                      boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 20px rgba(212,160,23,0.08)',
                    }}
                    onMouseEnter={openShop} onMouseLeave={closeShop}
                  >
                    {[
                      { href: '/shop', label: 'All Products', sub: 'Browse full catalog', gold: false },
                      { href: '/shop?cat=native', label: 'Native Chicken', sub: 'Pure Gavrani free-range', gold: false },
                      { href: '/shop?cat=eggs', label: 'Organic Eggs', sub: 'Herbal-fed brown eggs', gold: false },
                      { href: '/wholesale', label: 'Wholesale / B2B', sub: 'Hotels & distributors', gold: true },
                    ].map(item => (
                      <Link key={item.href} href={item.href}
                        className="flex flex-col px-3 py-2.5 rounded-xl hover:bg-brand-gold/10 transition-all group/item"
                        onClick={() => setShopDropdown(false)}
                      >
                        <span className={`font-heading font-bold text-[11px] ${item.gold ? 'text-brand-goldLight' : 'text-white'} group-hover/item:text-brand-goldLight transition-colors`}>{item.label}</span>
                        <span className="text-[9px] text-white/40 font-label mt-0.5">{item.sub}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {[
                { href: '/wholesale', label: 'Wholesale' },
                { href: '/quality', label: 'Quality' },
                { href: '/recipes', label: 'Recipes' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/blog', label: 'Blog' },
                { href: '/contact', label: 'Contact' },
              ].map(link => (
                <Link key={link.href} href={link.href}
                  className="px-3 py-2 rounded-lg hover:text-white hover:bg-white/8 transition-all duration-200">
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* ── Desktop Actions ── */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">

              {/* Partner Button */}
              <button
                onClick={() => setIsPartnerRegistrationOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-heading font-black uppercase tracking-widest transition-all duration-300"
                style={{
                  background: 'rgba(27,67,50,0.6)',
                  border: '1px solid rgba(212,160,23,0.35)',
                  color: 'rgba(212,160,23,0.9)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(27,67,50,0.9)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(212,160,23,0.7)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 16px rgba(212,160,23,0.25)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(27,67,50,0.6)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(212,160,23,0.35)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '';
                }}
              >
                <Users className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Partner</span>
              </button>

              {/* Language Toggle */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-3 py-2 rounded-full text-[10px] font-label font-semibold text-white/60 hover:text-white transition-all duration-200"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                title="Switch Language"
              >
                <Globe className="w-3.5 h-3.5 text-brand-gold/60" />
                <span>{language === 'en' ? 'मराठी' : 'EN'}</span>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-white/50 hover:text-brand-goldLight transition-all duration-200"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                title="Toggle Theme"
              >
                {theme === 'light'
                  ? <Moon className="w-4 h-4" />
                  : <Sun className="w-4 h-4 text-brand-gold" />
                }
              </button>

              {/* Auth */}
              {customer ? (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setIsCustomerDashboardOpen(true)}
                    className="flex items-center gap-2 px-3 py-2 rounded-full text-[10px] font-heading font-bold text-white hover:text-brand-goldLight transition-all"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                  >
                    <User className="w-3.5 h-3.5 text-brand-gold" />
                    <span className="max-w-[80px] truncate">{customer.name}</span>
                  </button>
                  <button
                    onClick={logoutCustomer}
                    className="p-2 rounded-full text-rose-400/70 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                    title="Logout"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="btn-glass text-[10px] !py-2 !px-4"
                >
                  <User className="w-3.5 h-3.5" />
                  Login
                </button>
              )}

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-black text-[10px] uppercase tracking-widest text-brand-dark transition-all duration-300 hover:scale-[1.04] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #A07810 0%, #D4A017 40%, #F3C649 70%, #D4A017 100%)',
                  boxShadow: '0 4px 20px rgba(212,160,23,0.45)',
                }}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.cart}</span>
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-brand-forest text-brand-goldLight flex items-center justify-center text-[9px] font-black border border-brand-gold/40 shadow-sm">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>

            {/* ── Mobile Actions ── */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-xl text-brand-charcoal"
                style={{ background: 'linear-gradient(135deg, #D4A017, #F3C649)' }}
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-forest text-brand-goldLight text-[8px] font-black flex items-center justify-center border border-brand-gold/40">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-white/80 hover:text-white transition-all"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* ── Mobile Drawer ── */}
      {mobileMenuOpen && (
        <div
          className="mobile-menu-open xl:hidden max-h-[88vh] overflow-y-auto"
          style={{
            background: 'rgba(6,16,11,0.96)',
            backdropFilter: 'blur(40px)',
            borderBottom: '1px solid rgba(212,160,23,0.2)',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 py-6 space-y-5">

            {/* Auth Row */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              {customer ? (
                <button
                  onClick={() => { setIsCustomerDashboardOpen(true); setMobileMenuOpen(false); }}
                  className="flex items-center gap-2 text-xs font-heading font-bold text-brand-goldLight"
                >
                  <div className="w-7 h-7 rounded-full bg-brand-gold/20 border border-brand-gold/40 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-brand-gold" />
                  </div>
                  {customer.name}
                </button>
              ) : (
                <button
                  onClick={() => { setIsAuthModalOpen(true); setMobileMenuOpen(false); }}
                  className="flex items-center gap-2 text-xs font-heading font-bold text-brand-goldLight"
                >
                  <User className="w-4 h-4" /> Login / Register
                </button>
              )}
              <div className="flex items-center gap-2">
                <button onClick={toggleLanguage}
                  className="px-3 py-1.5 rounded-full text-[10px] font-bold text-brand-gold border border-brand-gold/30 bg-brand-gold/10">
                  {language === 'en' ? 'मराठी' : 'EN'}
                </button>
                <button onClick={toggleTheme} className="p-2 rounded-full bg-white/8 border border-white/10">
                  {theme === 'light' ? <Moon className="w-4 h-4 text-white/60" /> : <Sun className="w-4 h-4 text-brand-gold" />}
                </button>
              </div>
            </div>

            {/* Nav Links */}
            <div className="grid grid-cols-2 gap-1">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/leadership', label: 'Leadership' },
                { href: '/shop', label: 'Shop' },
                { href: '/wholesale', label: 'Wholesale' },
                { href: '/quality', label: 'Quality' },
                { href: '/recipes', label: 'Recipes' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/blog', label: 'Blog' },
                { href: '/impact', label: 'Impact' },
                { href: '/careers', label: 'Careers' },
                { href: '/contact', label: 'Contact' },
              ].map(link => (
                <Link key={link.href} href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-heading font-semibold text-white/80 hover:text-brand-goldLight hover:bg-brand-gold/10 transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile CTA */}
            <button
              onClick={() => { setIsPartnerRegistrationOpen(true); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-heading font-black text-xs uppercase tracking-wider text-brand-forest"
              style={{ background: 'linear-gradient(135deg, #D4A017, #F3C649)' }}
            >
              <Users className="w-4 h-4" /> Join Partner Network
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
