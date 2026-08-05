'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { getCompanyProfile, CompanyProfile } from '@/data/companyProfile';
import {
  MessageCircle,
  ShieldCheck,
  Heart,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  FileText,
  Lock,
  RotateCcw,
  Truck,
  ArrowUpRight,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const [profile, setProfile] = useState<CompanyProfile>(getCompanyProfile());
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    setProfile(getCompanyProfile());
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const quickLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/leadership', label: 'Executive Team' },
    { href: '/shop', label: 'Product Catalog' },
    { href: '/impact', label: 'Community Impact' },
    { href: '/recipes', label: 'Native Recipes' },
    { href: '/wholesale', label: 'Wholesale / B2B' },
    { href: '/gallery', label: 'Farm Gallery' },
    { href: '/contact', label: 'Contact Hub' },
  ];

  const policies = [
    {
      icon: <Lock className="w-3.5 h-3.5 text-brand-gold" />,
      label: 'Privacy Policy',
      msg: 'Gavran Heritage Poultry respects your privacy. All customer data and location permissions are used strictly for order fulfillment and never shared with third parties.',
    },
    {
      icon: <FileText className="w-3.5 h-3.5 text-brand-gold" />,
      label: 'Terms & Conditions',
      msg: 'All products delivered are 100% genuine free-range native poultry. Orders are subject to daily farm availability.',
    },
    {
      icon: <RotateCcw className="w-3.5 h-3.5 text-brand-gold" />,
      label: 'Refund Policy',
      msg: 'Damaged or unsatisfactory orders are eligible for immediate replacement or full refund within 4 hours of delivery.',
    },
    {
      icon: <Truck className="w-3.5 h-3.5 text-brand-gold" />,
      label: 'Shipping Policy',
      msg: 'Same-day temperature-controlled cold-chain delivery available across Nandurbar & neighboring districts.',
    },
  ];

  return (
    <footer
      className="relative text-white border-t pt-16 pb-12 z-10"
      style={{
        background: 'rgba(5,12,8,0.92)',
        backdropFilter: 'blur(48px)',
        WebkitBackdropFilter: 'blur(48px)',
        borderTopColor: 'rgba(212,160,23,0.2)',
      }}
    >
      {/* Top gold accent line */}
      <div className="absolute top-0 left-10% right-10%"
        style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(212,160,23,0.6) 30%, rgba(243,198,73,0.8) 50%, rgba(212,160,23,0.6) 70%, transparent)',
          left: '10%',
          right: '10%',
          position: 'absolute',
        }}
      />

      <div className="max-w-[1440px] 2xl:max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12 space-y-12">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>

          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-brand-gold/50 overflow-hidden shadow-[0_0_15px_rgba(212,160,23,0.25)] shrink-0">
                <Image
                  src="/logo.png"
                  alt="Gavran Heritage Poultry Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading font-black text-lg text-white uppercase tracking-[0.12em]">
                  GAVRAN HERITAGE
                </span>
                <span className="font-label text-[9px] tracking-[0.22em] font-semibold text-brand-gold/60 uppercase mt-0.5">
                  POULTRY
                </span>
              </div>
            </div>

            <p className="font-body text-[12px] text-white/50 leading-relaxed">
              {profile.tagline}. 100% authentic free-range native poultry from Dhadgaon hills,
              empowering 350+ indigenous Adivasi farming families through fair trade.
            </p>

            {/* Contact Quick */}
            <div className="space-y-3 text-[12px]">
              {[
                { icon: <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" />, text: profile.address.fullAddress, href: undefined },
                { icon: <Phone className="w-3.5 h-3.5 text-brand-mintLight shrink-0" />, text: profile.mobileNumber, href: `tel:${profile.mobileNumber.replace(/\s+/g, '')}` },
                { icon: <Mail className="w-3.5 h-3.5 text-brand-gold shrink-0" />, text: profile.emailAddress, href: `mailto:${profile.emailAddress}` },
                { icon: <Clock className="w-3.5 h-3.5 text-brand-mintLight shrink-0" />, text: profile.workingHours, href: undefined },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 text-white/55">
                  {item.icon}
                  {item.href ? (
                    <a href={item.href} className="hover:text-brand-goldLight transition-colors">{item.text}</a>
                  ) : (
                    <span className="leading-relaxed">{item.text}</span>
                  )}
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${profile.whatsappNumber}?text=Hi%20Gavran%20Heritage%20Poultry,%20I%20want%20to%20place%20an%20order.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-black text-[10px] uppercase tracking-wider text-white hover:scale-105 transition-all"
              style={{ background: '#25D366', boxShadow: '0 4px 16px rgba(37,211,102,0.35)' }}
            >
              <MessageCircle className="w-4 h-4" />
              Connect on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-black text-[10px] uppercase tracking-[0.18em] text-brand-goldLight mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href}
                    className="font-label text-[12px] text-white/50 hover:text-brand-goldLight transition-colors flex items-center gap-1 group">
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-black text-[10px] uppercase tracking-[0.18em] text-brand-mintLight mb-5">
              Policies & Compliance
            </h4>
            <ul className="space-y-2.5">
              {policies.map((p, i) => (
                <li key={i}>
                  <button
                    onClick={() => alert(p.msg)}
                    className="flex items-center gap-2 font-label text-[12px] text-white/50 hover:text-brand-goldLight transition-colors"
                  >
                    {p.icon}
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>

            <div
              className="mt-5 p-3.5 rounded-xl text-[11px] text-white/45 leading-relaxed"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div className="flex items-center gap-1.5 text-brand-goldLight font-heading font-bold text-[10px] mb-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Quality Guarantee
              </div>
              Registered Entity: Gavran Heritage Poultry, Panbari (Utarpada), Post Talai, Taluka Dhadgaon, District Nandurbar, Maharashtra - 425414.
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-heading font-black text-[10px] uppercase tracking-[0.18em] text-brand-goldLight mb-1">
              Newsletter & Offers
            </h4>
            <p className="font-body text-[12px] text-white/50 leading-relaxed">
              Subscribe for weekly flock availability, fresh recipe guides, and exclusive community festival discounts.
            </p>

            <form onSubmit={handleNewsletter} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="glass-input w-full px-4 py-3 text-[12px] font-label pr-12"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg font-heading font-black text-[9px] text-brand-charcoal flex items-center"
                  style={{ background: 'linear-gradient(135deg, #D4A017, #F3C649)' }}
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-heading font-bold">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Thank you for subscribing!
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-label text-[11px] text-white/30 text-center sm:text-left">
          <span>
            © {new Date().getFullYear()} {profile.businessName}. All Rights Reserved.
          </span>
          <span className="flex items-center gap-1.5">
            Empowering Adivasi Farmers in Nandurbar, Maharashtra
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </span>
        </div>

      </div>
    </footer>
  );
};
