'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { usePortal } from '@/context/PortalContext';
import {
  ShoppingBag,
  Play,
  Leaf,
  ShieldCheck,
  Truck,
  Users,
  Egg,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setIsPartnerRegistrationOpen } = usePortal();

  return (
    <section className="relative min-h-screen w-full bg-[#080808] text-[#F5F5F5] overflow-hidden select-none flex flex-col justify-between pt-0 lg:pt-32 pb-8 z-10">

      {/* ── DESKTOP SEAMLESS FULL-FRAME BACKGROUND LAYER (UNTOUCHED DESKTOP 1025px+) ── */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Full Viewport 4K Background Image */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full h-full"
        >
          <Image
            src="/images/hero_assal_gavran.jpg"
            alt="Gavran Heritage Poultry Complete 4K Hero Artwork"
            fill
            priority
            quality={100}
            className="object-contain object-right-center filter brightness-[0.95] contrast-[1.05]"
          />
        </motion.div>

        {/* Ambient Volumetric Gold Glow */}
        <motion.div
          animate={{ opacity: [0.18, 0.32, 0.18], scale: [0.96, 1.05, 0.96] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-[650px] h-[650px] rounded-full blur-[160px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #D4AF37 0%, #B8860B 40%, transparent 75%)' }}
        />

        {/* Dark Studio Gradient Overlays */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, #080808 0%, rgba(8,8,8,0.85) 30%, rgba(8,8,8,0.2) 60%, rgba(8,8,8,0.65) 85%, #080808 100%), linear-gradient(to bottom, #080808 0%, transparent 15%, transparent 85%, #080808 100%)',
          }}
        />
      </div>

      {/* ── MOBILE & TABLET STICKY SCROLL LAYOUT (MOBILE ONLY < 1025px) ── */}
      <div className="lg:hidden flex flex-col w-full z-20 pt-16 sm:pt-20">
        
        {/* 1. FULL WIDTH STICKY HERO ARTWORK IMAGE (STARTS IMMEDIATELY BELOW HEADER, GAP 0-8PX) */}
        <div className="sticky top-16 sm:top-20 z-0 w-full h-[40vh] sm:h-[48vh] min-h-[260px] max-h-[440px] overflow-hidden">
          <Image
            src="/images/hero_assal_gavran.jpg"
            alt="Gavran Heritage Poultry Hero Artwork"
            fill
            priority
            quality={100}
            className="object-contain object-center filter brightness-[0.96] contrast-[1.05]"
          />
          {/* Dark Gradient Overlay Fade Over Image Bottom for Smooth Overlap */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, transparent 25%, rgba(8,8,8,0.3) 60%, rgba(8,8,8,0.92) 88%, #080808 100%)',
            }}
          />
        </div>

        {/* MASTER LAYOUT CONTAINER FOR MOBILE CONTENT (SCROLLS OVER STICKY IMAGE) ── */}
        <div className="relative z-10 -mt-10 sm:-mt-12 max-w-[1440px] w-full mx-auto px-5 sm:px-8 space-y-6 pb-8">
          
          {/* 2. HERO TEXT & DESCRIPTION (NO OUTER CONTAINER BOX - PLAIN FLOATING CONTENT) */}
          <div className="text-center space-y-4">
            {/* Small Premium Tag Overlapping Bottom Edge of Image */}
            <div className="inline-flex items-center justify-center gap-2 text-[#D4AF37] text-[11px] font-heading font-extrabold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full bg-[#080808]/90 backdrop-blur-md border border-[#D4AF37]/40 shadow-luxury">
              <Sparkles className="w-3.5 h-3.5 fill-[#D4AF37]" />
              <span>100% PURE HERITAGE POULTRY</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif font-black text-3xl sm:text-5xl leading-[1.06] tracking-tight text-[#F5F5F5] drop-shadow-xl max-w-xl mx-auto pt-1">
              Premium Gavrani <br />
              <span className="text-[#F5F5F5]">Eggs & Hens</span>
            </h1>

            {/* Description */}
            <p className="font-sans text-xs sm:text-sm text-[#D4D4D4] leading-relaxed max-w-lg mx-auto drop-shadow pt-1">
              Raised naturally in the pristine hills of Maharashtra. Fresh Gavran eggs and native hens sourced directly from trusted rural farms using traditional free-range farming practices.
            </p>

            {/* 3. BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full max-w-[320px] sm:max-w-none mx-auto">
              {/* Primary Shop Now Button */}
              <Link
                href="/shop"
                className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider bg-[#D4AF37] hover:bg-[#E5C158] text-[#080808] shadow-[0_4px_24px_rgba(212,175,55,0.4)] transition-all duration-300 active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4 fill-[#080808] group-hover:rotate-12 transition-transform" />
                <span>SHOP NOW</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Secondary Explore Farm Button */}
              <a
                href="#transparent-pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-[#F5F5F5] bg-[#080808]/70 hover:bg-[#080808]/95 border border-white/20 hover:border-[#D4AF37] backdrop-blur-md transition-all duration-300"
              >
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                  <Play className="w-3 h-3 text-[#F5F5F5] fill-[#F5F5F5] ml-0.5" />
                </div>
                <span>EXPLORE FARM</span>
              </a>
            </div>
          </div>

          {/* 4. FEATURE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-[#080808]/85 backdrop-blur-xl border border-white/10 p-3 rounded-2xl flex items-center gap-3 shadow-luxury">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-[11px] text-[#F5F5F5] uppercase">Natural Feed</h4>
                <p className="font-sans text-[9px] text-[#A7A7A7]">Herbal & chemical free</p>
              </div>
            </div>

            <div className="bg-[#080808]/85 backdrop-blur-xl border border-white/10 p-3 rounded-2xl flex items-center gap-3 shadow-luxury">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-[11px] text-[#F5F5F5] uppercase">100% Healthy</h4>
                <p className="font-sans text-[9px] text-[#A7A7A7]">Naturally raised</p>
              </div>
            </div>

            <div className="bg-[#080808]/85 backdrop-blur-xl border border-white/10 p-3 rounded-2xl flex items-center gap-3 shadow-luxury">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                <Truck className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-[11px] text-[#F5F5F5] uppercase">Fresh Delivery</h4>
                <p className="font-sans text-[9px] text-[#A7A7A7]">Cold-chain express</p>
              </div>
            </div>
          </div>

          {/* 5. STATISTICS PANEL */}
          <div className="bg-[#080808]/90 backdrop-blur-2xl rounded-2xl border border-[#D4AF37]/30 p-3.5 shadow-luxury grid grid-cols-2 gap-3.5 items-center">
            {/* Column 1 */}
            <div className="flex items-center gap-2.5 justify-start px-1">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 font-bold text-lg">
                🐔
              </div>
              <div>
                <div className="font-heading font-black text-xl text-[#F5F5F5] tracking-tight">100%</div>
                <div className="font-sans text-[10px] text-[#A7A7A7]">Pure Gavrani Breed</div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex items-center gap-2.5 justify-start px-1 border-l border-white/10">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Users className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div>
                <div className="font-heading font-black text-xl text-[#F5F5F5] tracking-tight">350+</div>
                <div className="font-sans text-[10px] text-[#A7A7A7]">Trusted Farmers</div>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex items-center gap-2.5 justify-start px-1 border-t border-white/10 pt-2">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Truck className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div>
                <div className="font-heading font-black text-xl text-[#F5F5F5] tracking-tight">2Hr</div>
                <div className="font-sans text-[10px] text-[#A7A7A7]">Cold-chain Delivery</div>
              </div>
            </div>

            {/* Column 4 */}
            <div className="flex items-center gap-2.5 justify-start px-1 border-t border-l border-white/10 pt-2">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Egg className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div>
                <div className="font-heading font-black text-xl text-[#F5F5F5] tracking-tight">50K+</div>
                <div className="font-sans text-[10px] text-[#A7A7A7]">Happy Customers</div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* ── DESKTOP HERO CONTAINER (VISIBLE ONLY ON DESKTOP 1025px+) ── */}
      <div className="hidden lg:flex min-h-screen relative max-w-[1440px] 2xl:max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-col justify-between pt-28 sm:pt-32 pb-8 z-20">
        
        {/* ── DESKTOP GRID (12 COLUMNS) ── */}
        <div className="grid grid-cols-12 gap-16 items-center min-h-[60vh] flex-1 my-auto">
          
          {/* ── TEXT CONTENT COLUMN (5 COLUMNS) ── */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-5 space-y-7 z-30"
          >
            {/* Small Premium Tag */}
            <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs font-heading font-extrabold tracking-[0.22em] uppercase">
              <Sparkles className="w-3.5 h-3.5 fill-[#D4AF37]" />
              <span>100% PURE HERITAGE POULTRY</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif font-black text-6xl xl:text-[72px] leading-[1.05] tracking-tight text-[#F5F5F5] drop-shadow-xl">
              Premium Gavrani <br />
              <span className="text-[#F5F5F5]">Eggs & Hens</span>
            </h1>

            {/* Description */}
            <p className="font-sans text-base text-[#A7A7A7] leading-relaxed max-w-lg drop-shadow">
              Raised naturally in the pristine hills of Maharashtra. Fresh Gavran eggs and native hens sourced directly from trusted rural farms using traditional free-range farming practices.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-row items-center gap-4 pt-2">
              {/* Primary Shop Now Button */}
              <Link
                href="/shop"
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider bg-[#D4AF37] hover:bg-[#E5C158] text-[#080808] shadow-[0_4px_24px_rgba(212,175,55,0.4)] hover:shadow-[0_6px_30px_rgba(212,175,55,0.6)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4 fill-[#080808] group-hover:rotate-12 transition-transform" />
                <span>SHOP NOW</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Secondary Explore Farm Button */}
              <a
                href="#transparent-pricing"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-[#F5F5F5] bg-[#080808]/70 hover:bg-[#080808]/95 border border-white/20 hover:border-[#D4AF37] backdrop-blur-md transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                  <Play className="w-3 h-3 text-[#F5F5F5] fill-[#F5F5F5] ml-0.5" />
                </div>
                <span>EXPLORE FARM</span>
              </a>
            </div>
          </motion.div>

          {/* ── DESKTOP RIGHT COLUMN: FLOATING FEATURE CARDS (7 COLUMNS) ── */}
          <div className="col-span-7 relative min-h-[520px] flex items-center justify-end">
            {/* Floating Glass Feature Cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col gap-4 z-30 pointer-events-auto"
            >
              {/* Feature 1 */}
              <motion.div
                whileHover={{ scale: 1.03, x: -4 }}
                className="bg-[#080808]/75 backdrop-blur-xl border border-white/10 hover:border-[#D4AF37]/60 p-3.5 rounded-2xl flex items-center gap-3.5 shadow-luxury transition-all duration-300 w-52 group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Leaf className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-heading font-black text-xs text-[#F5F5F5] uppercase tracking-wider">Natural Feed</h4>
                  <p className="font-sans text-[10px] text-[#A7A7A7]">Herbal diet • Chemical free</p>
                </div>
              </motion.div>

              {/* Feature 2 */}
              <motion.div
                whileHover={{ scale: 1.03, x: -4 }}
                className="bg-[#080808]/75 backdrop-blur-xl border border-white/10 hover:border-[#D4AF37]/60 p-3.5 rounded-2xl flex items-center gap-3.5 shadow-luxury transition-all duration-300 w-52 group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-heading font-black text-xs text-[#F5F5F5] uppercase tracking-wider">100% Healthy</h4>
                  <p className="font-sans text-[10px] text-[#A7A7A7]">Vaccinated • Naturally raised</p>
                </div>
              </motion.div>

              {/* Feature 3 */}
              <motion.div
                whileHover={{ scale: 1.03, x: -4 }}
                className="bg-[#080808]/75 backdrop-blur-xl border border-white/10 hover:border-[#D4AF37]/60 p-3.5 rounded-2xl flex items-center gap-3.5 shadow-luxury transition-all duration-300 w-52 group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Truck className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-heading font-black text-xs text-[#F5F5F5] uppercase tracking-wider">Fresh Delivery</h4>
                  <p className="font-sans text-[10px] text-[#A7A7A7]">Cold-chain • Fast delivery</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>

        {/* ── DESKTOP BOTTOM STATISTICS PANEL ── */}
        <div className="w-full z-20 mt-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[#080808]/85 backdrop-blur-2xl rounded-3xl border border-[#D4AF37]/30 p-6 shadow-luxury grid grid-cols-4 gap-4 items-center"
          >
            {/* Column 1 */}
            <div className="flex items-center gap-4 justify-start px-4">
              <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 font-bold text-xl">
                🐔
              </div>
              <div>
                <div className="font-heading font-black text-3xl text-[#F5F5F5] tracking-tight">100%</div>
                <div className="font-sans text-[11px] text-[#A7A7A7]">Pure Gavrani Breed</div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex items-center gap-4 justify-start px-4 border-l border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Users className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <div className="font-heading font-black text-3xl text-[#F5F5F5] tracking-tight">350+</div>
                <div className="font-sans text-[11px] text-[#A7A7A7]">Trusted Farmers</div>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex items-center gap-4 justify-start px-4 border-l border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Truck className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <div className="font-heading font-black text-3xl text-[#F5F5F5] tracking-tight">2Hr</div>
                <div className="font-sans text-[11px] text-[#A7A7A7]">Cold-chain Delivery</div>
              </div>
            </div>

            {/* Column 4 */}
            <div className="flex items-center gap-4 justify-start px-4 border-l border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Egg className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <div className="font-heading font-black text-3xl text-[#F5F5F5] tracking-tight">50K+</div>
                <div className="font-sans text-[11px] text-[#A7A7A7]">Happy Customers</div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="flex items-center justify-center gap-2 mt-4 text-[#A7A7A7] text-[10px] sm:text-[11px] font-heading font-bold uppercase tracking-widest z-20">
        <div className="w-4 h-6 rounded-full border border-white/20 flex items-start justify-center p-1">
          <div className="w-1 h-1.5 rounded-full bg-[#D4AF37] animate-bounce" />
        </div>
        <span>SCROLL TO EXPLORE</span>
      </div>

    </section>
  );
};
