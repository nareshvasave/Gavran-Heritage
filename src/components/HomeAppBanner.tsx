'use client';

import React from 'react';
import { Smartphone, Download, Sparkles, CheckCircle2 } from 'lucide-react';

export const HomeAppBanner: React.FC = () => {
  return (
    <section className="py-16 relative bg-transparent z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div
          className="relative rounded-3xl p-8 sm:p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 gold-top-line"
          style={{
            background: 'linear-gradient(145deg, rgba(27,67,50,0.7) 0%, rgba(8,20,14,0.85) 100%)',
            backdropFilter: 'blur(48px)',
            WebkitBackdropFilter: 'blur(48px)',
            border: '1px solid rgba(212,160,23,0.25)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}
        >
          {/* Ambient background glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.1) 0%, transparent 70%)' }}
          />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(82,183,136,0.08) 0%, transparent 70%)' }}
          />

          {/* Left: Copy */}
          <div className="relative z-10 space-y-5 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2">
              <span className="badge-gold">
                <Sparkles className="w-3 h-3" />
                Coming Soon
              </span>
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-4xl text-white leading-tight tracking-tight">
              Gavran Heritage<br />
              <span className="text-gold-gradient" style={{ WebkitTextFillColor: 'transparent' }}>
                Mobile App
              </span>
            </h2>
            <p className="font-body text-sm text-white/60 leading-relaxed">
              Order fresh native poultry, track live GPS deliveries, receive instant harvest notifications,
              and access exclusive Adivasi farmer subscriptions — directly on Android & iOS.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              {[
                { icon: <Smartphone className="w-4 h-4 text-brand-gold" />, label: 'Android — Google Play' },
                { icon: <Smartphone className="w-4 h-4 text-brand-mintLight" />, label: 'iOS — App Store' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading font-bold text-[10px] uppercase tracking-wider text-white/70"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: PWA Card */}
          <div className="relative z-10 w-full md:w-auto shrink-0">
            <div
              className="p-6 rounded-2xl space-y-4 max-w-xs mx-auto"
              style={{
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid rgba(212,160,23,0.2)',
                backdropFilter: 'blur(16px)',
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto"
                style={{
                  background: 'linear-gradient(145deg, rgba(212,160,23,0.2), rgba(212,160,23,0.05))',
                  border: '1px solid rgba(212,160,23,0.3)',
                }}
              >
                <Download className="w-6 h-6 text-brand-gold" />
              </div>
              <h4 className="font-heading font-black text-sm text-white text-center">1-Click PWA Access</h4>
              <p className="font-body text-[11px] text-white/50 text-center leading-relaxed">
                Add our web app to your mobile home screen for instant ordering without waiting for the full app.
              </p>

              {/* Feature List */}
              <div className="space-y-2">
                {['No app download needed', 'Works offline', 'Instant notifications'].map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                    <span className="font-label text-[10px] text-white/60">{f}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => alert('Tap your browser menu → "Add to Home Screen" to install Gavran Heritage instantly!')}
                className="w-full py-3 rounded-xl font-heading font-black text-[10px] uppercase tracking-[0.12em] text-brand-charcoal transition-all hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #D4A017, #F3C649)',
                  boxShadow: '0 4px 16px rgba(212,160,23,0.4)',
                }}
              >
                Add to Home Screen
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
