'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        <div className="text-center space-y-2">
          <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-widest">TERMS OF SERVICE</span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white">Terms & Conditions</h1>
        </div>

        <div className="bg-white dark:bg-brand-dark rounded-3xl p-8 border border-brand-gold/30 shadow-luxury space-y-6 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>Welcome to Gavran Heritage Poultry. By accessing our website or placing an order, you agree to comply with the following terms:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Product Availability:</strong> All products are 100% genuine free-range native poultry and organic brown eggs. Availability depends on daily pasture supply.</li>
            <li><strong>Pricing:</strong> Prices are displayed in Indian Rupees (INR) and include applicable taxes unless specified otherwise.</li>
            <li><strong>Order Placement:</strong> Orders confirmed on our website or via WhatsApp are binding. You will receive an automated WhatsApp confirmation upon placement.</li>
            <li><strong>Entity Details:</strong> Operating registered entity: Gavran Heritage Poultry, Panbari (Utarpada), Post Talai, Taluka Dhadgaon, District Nandurbar, Maharashtra - 425414.</li>
          </ul>
        </div>
      </div>
      <Footer />
    </main>
  );
}
