'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { StoriesSection } from '@/components/StoriesSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { CustomerAuthModal } from '@/components/CustomerAuthModal';
import { CustomerDashboardModal } from '@/components/CustomerDashboardModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { BackToTop } from '@/components/BackToTop';

export default function BlogPage() {
  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      <div className="py-8 bg-brand-forest text-white text-center">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-gold">Blog, News & Announcements</h1>
        <p className="font-body text-xs sm:text-sm text-neutral-200 mt-2 max-w-xl mx-auto">
          Read customer stories, nutrition articles, festival offers, and business growth announcements.
        </p>
      </div>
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
