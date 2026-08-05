'use client';

import React, { useState } from 'react';
import { MessageCircle, X, ChevronRight, Store, Home, Utensils, Truck } from 'lucide-react';

const categories = [
  {
    label: 'Household Order',
    icon: <Home className="w-4 h-4" style={{ color: '#4ade80' }} />,
    msg: 'Hi Naresh, I want to order fresh Gavrani chicken for my household family meal.',
    color: 'rgba(74,222,128,0.2)',
  },
  {
    label: 'Retail Shop Inquiry',
    icon: <Store className="w-4 h-4" style={{ color: '#60a5fa' }} />,
    msg: 'Hi Naresh, I own a retail poultry shop and would like weekly stock pricing.',
    color: 'rgba(96,165,250,0.2)',
  },
  {
    label: 'Hotel / Restaurant',
    icon: <Utensils className="w-4 h-4" style={{ color: '#fbbf24' }} />,
    msg: 'Hi Naresh, I am a hotel/restaurant owner looking for sample bird batches.',
    color: 'rgba(251,191,36,0.2)',
  },
  {
    label: 'Wholesale & Catering',
    icon: <Truck className="w-4 h-4" style={{ color: '#c084fc' }} />,
    msg: 'Hi Naresh, I need a bulk order (50+ birds) for an event caterer.',
    color: 'rgba(192,132,252,0.2)',
  },
];

export const WhatsAppFloat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">

      {/* Expanded Menu */}
      {isOpen && (
        <div
          className="mb-4 w-72 sm:w-80 rounded-3xl p-5 animate-scale-in"
          style={{
            background: 'rgba(6,16,11,0.94)',
            backdropFilter: 'blur(40px)',
            WebkitBackdropFilter: 'blur(40px)',
            border: '1px solid rgba(212,160,23,0.3)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 mb-4"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)] animate-pulse" />
              <span className="font-heading font-black text-[10px] uppercase tracking-[0.15em] text-brand-goldLight">
                WhatsApp Live Ordering (+91 9420272066)
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full text-white/30 hover:text-white hover:bg-white/8 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="font-body text-[11px] text-white/50 mb-4 leading-relaxed">
            Select your buyer category to open a direct chat with our Founder:
          </p>

          <div className="space-y-2">
            {categories.map((cat, idx) => (
              <a
                key={idx}
                href={`https://wa.me/919420272066?text=${encodeURIComponent(cat.msg)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl font-heading font-bold text-xs text-white group transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = cat.color;
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(212,160,23,0.4)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg" style={{ background: cat.color }}>
                    {cat.icon}
                  </div>
                  <span>{cat.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-brand-goldLight group-hover:translate-x-0.5 transition-all" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="whatsapp-glow flex items-center gap-3 px-5 py-3.5 rounded-full text-white font-heading font-black text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-[0.97]"
        style={{
          background: 'linear-gradient(135deg, #128C7E 0%, #25D366 60%, #25D366 100%)',
          border: '1px solid rgba(255,255,255,0.15)',
        }}
        title="WhatsApp Quick Order"
      >
        <MessageCircle className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
        <span className="hidden sm:inline">
          {isOpen ? 'Close Menu' : 'WhatsApp Order'}
        </span>
      </button>
    </div>
  );
};
