'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { ForBuyersSection } from '@/components/ForBuyersSection';
import { PartnershipSection } from '@/components/PartnershipSection';
import { PricingSection } from '@/components/PricingSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { CustomerAuthModal } from '@/components/CustomerAuthModal';
import { CustomerDashboardModal } from '@/components/CustomerDashboardModal';
import { PartnerRegistrationModal } from '@/components/PartnerRegistrationModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { BackToTop } from '@/components/BackToTop';

export default function WholesalePage() {
  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      <div className="py-8 bg-brand-forest text-white text-center">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-gold">Bulk, Wholesale & Hotel Supply</h1>
        <p className="font-body text-xs sm:text-sm text-neutral-200 mt-2 max-w-xl mx-auto">
          Commercial supply solutions for hotels, restaurants, caterers, retail stores, and regional distributors.
        </p>
      </div>
      <ForBuyersSection />
      <PricingSection />
      <PartnershipSection />
      <Footer />

      {/* Global Interactive Components */}
      <CartDrawer />
      <CheckoutModal />
      <CustomerAuthModal />
      <CustomerDashboardModal />
      <PartnerRegistrationModal />
      <WhatsAppFloat />
      <BackToTop />
    </main>
  );
}
