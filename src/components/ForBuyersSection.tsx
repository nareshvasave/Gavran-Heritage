'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion } from 'framer-motion';
import { MessageCircle, Home, Store, Utensils, Truck, ShoppingBag, CheckCircle } from 'lucide-react';

export const ForBuyersSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].buyers;

  const [activeTab, setActiveTab] = useState<'household' | 'retail' | 'hotel' | 'wholesale' | 'haat'>('hotel');

  const tabs = [
    { id: 'household', label: t.tabHousehold, icon: <Home className="w-4 h-4" /> },
    { id: 'retail', label: t.tabRetail, icon: <Store className="w-4 h-4" /> },
    { id: 'hotel', label: t.tabHotel, icon: <Utensils className="w-4 h-4" /> },
    { id: 'wholesale', label: t.tabWholesale, icon: <Truck className="w-4 h-4" /> },
    { id: 'haat', label: t.tabHaat, icon: <ShoppingBag className="w-4 h-4" /> },
  ] as const;

  const tabData = {
    household: {
      title: t.householdTitle,
      desc: t.householdDesc,
      capacity: "1 to 5 Birds per Order",
      settlement: "Cash-on-Delivery (COD) or Instant UPI Scan",
      image: "/images/hero_farm.png",
      benefits: [
        "100% genuine free-range Gavrani chicken for family meals",
        "Cleaned, weight-checked & packaged for fresh cooking",
        "Pre-order on WhatsApp for weekend home delivery",
        "Zero chemical growth boosters or antibiotic residues",
      ],
      whatsappMsg: "Hi Naru, I am a Household customer interested in placing an order for fresh Gavrani chicken for my family."
    },
    retail: {
      title: t.retailTitle,
      desc: t.retailDesc,
      capacity: "15 to 40 Birds per Weekly Delivery",
      settlement: "Pre-agreed weekly invoice settlement via UPI / Cash",
      image: "/images/gavran_hen.png",
      benefits: [
        "Consistent weekly inventory guaranteeing store availability",
        "Superior bird health & comb vibrancy fetching premium margins",
        "Transparent live-weight pricing matched to seasonal rates",
        "Dedicated weekly delivery slot directly to your retail shop",
      ],
      whatsappMsg: "Hi Naru, I own a Retail Poultry Shop and would like to inquire about a weekly supply of 15-40 Gavrani birds."
    },
    hotel: {
      title: t.hotelTitle,
      desc: t.hotelDesc,
      capacity: "20 to 60 Birds per Batch",
      settlement: "Weekly account billing / UPI settlement for regular kitchens",
      image: "/images/gourmet_dish.png",
      benefits: [
        "Uniform weight class (1.2kg - 1.6kg) ideal for restaurant portioning",
        "Rich fibrous muscle texture crafting authentic Gavran handi curries",
        "Guaranteed Wednesday & Thursday delivery before weekend kitchen rushes",
        "Sample batch available for head chef tasting & menu trial",
      ],
      whatsappMsg: "Hi Naru, I am a Hotel / Restaurant owner interested in scheduling sample batches and regular weekly supply."
    },
    wholesale: {
      title: t.wholesaleTitle,
      desc: t.wholesaleDesc,
      capacity: "50 to 200+ Birds on Advance Request",
      settlement: "50% advance booking deposit + COD balance at transit handover",
      image: "/images/transport_vehicle.png",
      benefits: [
        "Direct batch sourcing for wedding caterers, festivals & mass feasts",
        "Customized crate loading & direct vehicle delivery to event site",
        "Volume-based discounted rate structures",
        "Guaranteed biosecurity documentation and health certification",
      ],
      whatsappMsg: "Hi Naru, I am a Wholesale Caterer needing a large batch (50+ birds) for an upcoming event."
    },
    haat: {
      title: t.haatTitle,
      desc: t.haatDesc,
      capacity: "25 to 50 Birds per Haat Day",
      settlement: "Morning market stall handover with instant cash/UPI settlement",
      image: "/images/founder_naru.png",
      benefits: [
        "Guaranteed stall inventory at Dhadgaon, Shahada & Nandurbar weekly haats",
        "Pre-booked crates reserved under your name before general market opening",
        "Live bird health verification at handover point",
        "Support for local market traders with transparent pricing",
      ],
      whatsappMsg: "Hi Naru, I am a Weekly Haat vendor inquiring about reserved market-day bird crates."
    },
  };

  const currentContent = tabData[activeTab];

  return (
    <section id="buyers" className="py-24 relative bg-white dark:bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block mb-3">
            {t.tag}
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white tracking-tight leading-tight">
            {t.title}
          </h2>
          <p className="font-body text-base text-neutral-600 dark:text-neutral-300 mt-4">
            {t.subtitle}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-heading font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? 'bg-brand-forest text-brand-gold shadow-luxury-hover border-2 border-brand-gold scale-105'
                    : 'bg-brand-ivory dark:bg-brand-deep text-neutral-700 dark:text-neutral-300 border border-brand-forest/10 hover:border-brand-gold'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content Card */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-brand-ivory dark:bg-brand-deep rounded-3xl p-6 sm:p-12 border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-5 relative h-[320px] sm:h-[400px] rounded-2xl overflow-hidden shadow-luxury border border-brand-gold/30">
              <Image
                src={currentContent.image}
                alt={currentContent.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/60 backdrop-blur-md rounded-xl text-white">
                <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-brand-gold">
                  SEGMENT SPECIFICATION
                </span>
                <p className="font-heading font-bold text-base text-white mt-0.5">
                  {currentContent.capacity}
                </p>
              </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-forest dark:text-white mb-3">
                {currentContent.title}
              </h3>
              <p className="font-body text-sm sm:text-base text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">
                {currentContent.desc}
              </p>

              {/* Specs Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-white dark:bg-brand-dark p-4 rounded-xl border border-brand-forest/10 dark:border-brand-mint/20">
                  <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-wider block">
                    {t.capacityLabel}
                  </span>
                  <span className="font-body text-sm font-semibold text-brand-forest dark:text-white mt-1 block">
                    {currentContent.capacity}
                  </span>
                </div>

                <div className="bg-white dark:bg-brand-dark p-4 rounded-xl border border-brand-forest/10 dark:border-brand-mint/20">
                  <span className="font-heading font-bold text-xs text-brand-mint uppercase tracking-wider block">
                    {t.processLabel}
                  </span>
                  <span className="font-body text-sm font-semibold text-brand-forest dark:text-white mt-1 block">
                    {currentContent.settlement}
                  </span>
                </div>
              </div>

              {/* Benefits Checklist */}
              <div className="space-y-2 mb-8">
                {currentContent.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-200">
                    <CheckCircle className="w-4 h-4 text-brand-mint shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Category WhatsApp CTA */}
              <a
                href={`https://wa.me/919420272066?text=${encodeURIComponent(currentContent.whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-brand-forest via-[#1E563B] to-[#25D366] text-white px-6 py-3.5 rounded-xl font-heading font-bold text-xs sm:text-sm tracking-wider uppercase shadow-gold-glow hover:scale-105 transition-all"
              >
                <MessageCircle className="w-5 h-5 text-brand-gold" />
                <span>{t.cta}</span>
              </a>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
