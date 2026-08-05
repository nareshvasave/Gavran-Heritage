'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShieldCheck, Lock, CheckCircle2 } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center space-y-2">
          <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-widest">LEGAL & PRIVACY</span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white">Privacy Policy</h1>
          <p className="text-xs text-neutral-500">Last updated: August 2, 2026</p>
        </div>

        <div className="bg-white dark:bg-brand-dark rounded-3xl p-8 border border-brand-gold/30 shadow-luxury space-y-6 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
          <section className="space-y-2">
            <h2 className="font-heading font-extrabold text-lg text-brand-forest dark:text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-brand-gold" /> 1. Information We Collect
            </h2>
            <p>Gavran Heritage Poultry collects customer information strictly for order fulfillment, location accuracy during delivery, and customer service. This includes:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Contact Details: Full Name, Mobile Number, Email Address</li>
              <li>Delivery Address: House/Flat No., Landmark, Area, City, District, PIN Code</li>
              <li>Live GPS Location: Captured only with explicit browser permission during checkout to ensure delivery precision.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-extrabold text-lg text-brand-forest dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-mint" /> 2. How We Use Your Location Data
            </h2>
            <p>Your GPS coordinates are captured solely at the moment of order placement to guide our delivery driver to your exact doorstep. We <strong>never track you continuously</strong> after the order is completed.</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-extrabold text-lg text-brand-forest dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold" /> 3. Data Protection & Security
            </h2>
            <p>All transactions and data transmissions are secured using 256-bit SSL encryption and Firebase Authentication. We never sell, rent, or trade your personal information to third parties.</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-extrabold text-lg text-brand-forest dark:text-white">4. Contact Privacy Officer</h2>
            <p>For any privacy concerns, data deletion requests, or questions, contact us at <strong>gavranheritage@gmail.com</strong> or call <strong>+91 9420272066</strong>.</p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
