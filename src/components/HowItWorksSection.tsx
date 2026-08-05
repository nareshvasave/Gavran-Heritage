'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion } from 'framer-motion';
import { CheckCircle, Truck, ShieldCheck, Box, Home, ShoppingBag } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].howItWorks;

  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: <Home className="w-6 h-6" />,
      title: t.step1Title,
      desc: t.step1Desc,
      detail: "Partner farms in Takli Dhokeshwar are selected based on strict free-range conditions, clean spring water access, and ethical flock density.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: t.step2Title,
      desc: t.step2Desc,
      detail: "Every single bird is individually hand-inspected for weight compliance (1.0kg - 2.0kg), bright comb coloration, clean feathers, and active reflexes.",
    },
    {
      icon: <Box className="w-6 h-6" />,
      title: t.step3Title,
      desc: t.step3Desc,
      detail: "Birds are loaded in sanitized eco-friendly wooden/plastic ventilated crates at dusk when temperatures drop, minimizing bird stress.",
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: t.step4Title,
      desc: t.step4Desc,
      detail: "Overnight transport across the 450 KM corridor (Takli Dhokeshwar → Ahilyanagar → Malegaon → Dhule → Nandurbar → Dhadgaon) with planned hydration stops.",
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: t.step5Title,
      desc: t.step5Desc,
      detail: "Arrival at the Dhadgaon distribution hub where birds undergo post-travel health rest with clean electrolyte water and fresh grain.",
    },
    {
      icon: <ShoppingBag className="w-6 h-6" />,
      title: t.step6Title,
      desc: t.step6Desc,
      detail: "Immediate same-day dispatch to households, restaurants, retail shops, and weekly haat stalls across Nandurbar district.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative bg-brand-ivory dark:bg-brand-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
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

        {/* Transport Vehicle Hero Banner */}
        <div className="relative h-[260px] sm:h-[360px] w-full rounded-3xl overflow-hidden shadow-luxury border-2 border-brand-gold/20 mb-16 group">
          <Image
            src="/images/transport_vehicle.png"
            alt="450 KM Transport Vehicle in Western Ghats"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-forest/90 via-brand-forest/40 to-transparent" />
          <div className="absolute inset-0 flex items-center p-8 sm:p-12 text-white max-w-xl">
            <div>
              <span className="font-heading font-bold text-xs tracking-widest uppercase text-brand-gold bg-black/40 px-3 py-1 rounded-full border border-brand-gold/30 mb-3 inline-block">
                450 KM OPTIMIZED CORRIDOR
              </span>
              <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-white leading-tight">
                Takli Dhokeshwar ➔ Dhadgaon Direct Supply
              </h3>
              <p className="font-body text-xs sm:text-sm text-neutral-200 mt-2">
                Maintaining zero transit mortality through climate ventilation, humane spacing, and scheduled hydration stops.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Step Interactive Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => {
            const isSelected = activeStep === idx;
            return (
              <motion.div
                key={idx}
                onClick={() => setActiveStep(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border ${
                  isSelected
                    ? 'bg-brand-forest text-white border-brand-gold shadow-luxury-hover -translate-y-1'
                    : 'bg-white dark:bg-brand-dark text-neutral-800 dark:text-white border-brand-forest/10 dark:border-brand-mint/20 hover:border-brand-gold/50'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${isSelected ? 'bg-brand-gold text-brand-forest' : 'bg-brand-forest/10 dark:bg-brand-mint/10 text-brand-forest dark:text-brand-mint'}`}>
                    {step.icon}
                  </div>
                  <span className={`font-heading font-black text-xs px-3 py-1 rounded-full border ${isSelected ? 'border-brand-gold text-brand-gold bg-black/30' : 'border-neutral-300 dark:border-neutral-700 text-neutral-500'}`}>
                    STEP 0{idx + 1}
                  </span>
                </div>

                <h3 className={`font-heading font-bold text-lg mb-2 ${isSelected ? 'text-white' : 'text-brand-forest dark:text-white'}`}>
                  {step.title}
                </h3>
                <p className={`font-body text-xs sm:text-sm leading-relaxed ${isSelected ? 'text-neutral-200' : 'text-neutral-600 dark:text-neutral-300'}`}>
                  {step.desc}
                </p>
                <div className={`mt-4 pt-4 border-t text-xs font-normal leading-relaxed ${isSelected ? 'border-white/20 text-neutral-300' : 'border-neutral-100 dark:border-neutral-800 text-neutral-500'}`}>
                  {step.detail}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
