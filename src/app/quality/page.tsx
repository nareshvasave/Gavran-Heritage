'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { QualitySection } from '@/components/QualitySection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { BreedSection } from '@/components/BreedSection';
import { DeliverySection } from '@/components/DeliverySection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { CustomerAuthModal } from '@/components/CustomerAuthModal';
import { CustomerDashboardModal } from '@/components/CustomerDashboardModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { BackToTop } from '@/components/BackToTop';

export default function QualityPage() {
  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      <div className="py-8 bg-brand-forest text-white text-center">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-gold">Quality, Freshness & Safety Standards</h1>
        <p className="font-body text-xs sm:text-sm text-neutral-200 mt-2 max-w-xl mx-auto">
          Explore our 6-step biosecurity supply chain, natural herbal feeding protocols, and safe packaging.
        </p>
      </div>
      <QualitySection />
      <BreedSection />
      <HowItWorksSection />
      <DeliverySection />
      <Footer />

      {/* Global Interactive Components */}
      <CartDrawer />
      <CheckoutModal />
      <CustomerAuthModal />
      <CustomerDashboardModal />
      <WhatsAppFloat />
      <BackToTop />
    </main>
  );
}
