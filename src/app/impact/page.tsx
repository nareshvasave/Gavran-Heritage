'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { ImpactDashboard } from '@/components/ImpactDashboard';
import { StoriesSection } from '@/components/StoriesSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { CustomerAuthModal } from '@/components/CustomerAuthModal';
import { CustomerDashboardModal } from '@/components/CustomerDashboardModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { BackToTop } from '@/components/BackToTop';

export default function ImpactPage() {
  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      <div className="py-8 bg-brand-forest text-white text-center">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-gold">Adivasi Community Impact & Stories</h1>
        <p className="font-body text-xs sm:text-sm text-neutral-200 mt-2 max-w-xl mx-auto">
          Over 350+ indigenous tribal farming families empowered with fair prices and sustainable livelihoods in Dhadgaon, Nandurbar.
        </p>
      </div>
      <ImpactDashboard />
      <StoriesSection />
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
