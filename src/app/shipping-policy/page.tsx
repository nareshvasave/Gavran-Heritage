'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function ShippingPolicyPage() {
  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center space-y-2">
          <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-widest">DELIVERY & LOGISTICS</span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white">Shipping & Delivery Policy</h1>
        </div>

        <div className="bg-white dark:bg-brand-dark rounded-3xl p-8 border border-brand-gold/30 shadow-luxury space-y-6 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>Gavran Heritage Poultry maintains strict cold-chain delivery protocols across Nandurbar and neighboring regions:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Delivery Slots:</strong> Morning (7 AM - 10 AM), Afternoon (12 PM - 3 PM), Evening (5 PM - 8 PM).</li>
            <li><strong>Cold-Chain Packaging:</strong> Products are processed fresh, vacuum-packed, and transported in temperature-controlled insulated vehicles.</li>
            <li><strong>GPS Tracking:</strong> Customers receive live tracking link upon order dispatch via WhatsApp.</li>
            <li><strong>Delivery Fee:</strong> FREE delivery on orders above ₹500. A standard ₹50 fee applies for smaller orders.</li>
          </ul>
        </div>
      </div>
      <Footer />
    </main>
  );
}
