'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { RecipesSection } from '@/components/RecipesSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { CustomerAuthModal } from '@/components/CustomerAuthModal';
import { CustomerDashboardModal } from '@/components/CustomerDashboardModal';
import { RecipeModal } from '@/components/RecipeModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { BackToTop } from '@/components/BackToTop';

export default function RecipesPage() {
  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      <div className="py-8 bg-brand-forest text-white text-center">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-gold">Traditional Native Recipes & Culinary Guide</h1>
        <p className="font-body text-xs sm:text-sm text-neutral-200 mt-2 max-w-xl mx-auto">
          Authentic Maharashtrian Kala Mutton & Gavrani Chicken curry recipes passed down through generations.
        </p>
      </div>
      <RecipesSection />
      <Footer />

      {/* Global Interactive Components */}
      <CartDrawer />
      <CheckoutModal />
      <CustomerAuthModal />
      <CustomerDashboardModal />
      <RecipeModal />
      <WhatsAppFloat />
      <BackToTop />
    </main>
  );
}
