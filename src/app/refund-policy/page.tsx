'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center space-y-2">
          <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-widest">SATISFACTION GUARANTEE</span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white">Refund & Return Policy</h1>
        </div>

        <div className="bg-white dark:bg-brand-dark rounded-3xl p-8 border border-brand-gold/30 shadow-luxury space-y-6 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>Customer satisfaction is our highest priority at Gavran Heritage Poultry:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Quality Guarantee:</strong> If your delivery is damaged, defective, or fails to meet freshness standards, notify us within 4 hours of delivery.</li>
            <li><strong>Immediate Resolution:</strong> We offer instant replacement delivery or full refund to your original payment method / UPI within 24 hours.</li>
            <li><strong>Order Cancellation:</strong> Orders can be cancelled free of charge before dispatch via WhatsApp (+91 9420272066).</li>
          </ul>
        </div>
      </div>
      <Footer />
    </main>
  );
}
