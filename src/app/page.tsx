'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { HomeOrderNowSection } from '@/components/HomeOrderNowSection';
import { HomeNavigationCards } from '@/components/HomeNavigationCards';
import { HomePricingCalculatorSection } from '@/components/HomePricingCalculatorSection';
import { HomeFarmLocationSection } from '@/components/HomeFarmLocationSection';
import { HomeAppBanner } from '@/components/HomeAppBanner';
import { Footer } from '@/components/Footer';

/* Interactive Modals & Drawers */
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { CustomerDashboardModal } from '@/components/CustomerDashboardModal';
import { AiRecommendationModal } from '@/components/AiRecommendationModal';
import { PartnerRegistrationModal } from '@/components/PartnerRegistrationModal';
import { CustomerAuthModal } from '@/components/CustomerAuthModal';

/* Floating Action Widgets */
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { BackToTop } from '@/components/BackToTop';

export default function Home() {
  return (
    <main className="min-h-screen relative bg-brand-dark text-white overflow-x-hidden">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Order Now Shopping Section (Replaces TrustBar) */}
      <HomeOrderNowSection />

      {/* Multi-Page Navigation Gateway Cards */}
      <HomeNavigationCards />

      {/* Transparent Pricing & Pre-Order Calculator Section */}
      <HomePricingCalculatorSection />

      {/* Professional Poultry Farm Address & Location Map */}
      <HomeFarmLocationSection />

      {/* Mobile App Banner */}
      <HomeAppBanner />

      {/* Clean Footer */}
      <Footer />
      
      {/* Interactive Modals & Drawers */}
      <CartDrawer />
      <CheckoutModal />
      <CustomerDashboardModal />
      <AiRecommendationModal />
      <PartnerRegistrationModal />
      <CustomerAuthModal />

      {/* Floating Action Widgets */}
      <WhatsAppFloat />
      <BackToTop />
    </main>
  );
}
