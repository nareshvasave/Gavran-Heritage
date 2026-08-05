'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion } from 'framer-motion';
import { MapPin, Calendar, CheckCircle2, Navigation, AlertCircle } from 'lucide-react';

export const DeliverySection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].delivery;

  const scheduleDays = [
    { day: t.dayMon, status: "Farm Inspection", color: "bg-amber-500" },
    { day: t.dayTue, status: "Night Transport", color: "bg-blue-500" },
    { day: t.dayWed, status: "Dhadgaon Arrival", color: "bg-emerald-500" },
    { day: t.dayThu, status: "Hotel Deliveries", color: "bg-purple-500" },
    { day: t.dayFri, status: "Shahada & Taloda", color: "bg-cyan-500" },
    { day: t.daySat, status: "Household Pre-orders", color: "bg-indigo-500" },
    { day: t.daySun, status: "Dhadgaon Main Haat", color: "bg-brand-gold" },
  ];

  return (
    <section id="delivery" className="py-24 relative bg-white dark:bg-brand-dark">
      <div className="max-w-[1440px] 2xl:max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12">
        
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

        {/* Route Card Banner */}
        <div className="bg-brand-forest text-white rounded-3xl p-8 sm:p-10 border-2 border-brand-gold/30 shadow-luxury mb-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/20">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-brand-gold text-brand-forest font-bold">
                <Navigation className="w-6 h-6" />
              </div>
              <div>
                <span className="font-heading font-bold text-xs uppercase tracking-widest text-brand-gold">
                  DIRECT ROUTE NETWORK
                </span>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white mt-0.5">
                  {t.routeTitle}
                </h3>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-heading font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 animate-pulse" />
              <span>{t.availabilityBadge}</span>
            </div>
          </div>

          <p className="font-body text-sm sm:text-base text-neutral-200 mt-6 leading-relaxed">
            {t.routeDesc}
          </p>
        </div>

        {/* Weekly Calendar Schedule Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {scheduleDays.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-brand-ivory dark:bg-brand-deep rounded-2xl p-6 border border-brand-forest/10 dark:border-brand-mint/20 hover:border-brand-gold transition-all shadow-sm group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand-gold" />
                  <span className="font-heading font-bold text-xs text-neutral-500 uppercase">
                    DAY 0{idx + 1}
                  </span>
                </div>
                <span className={`text-[10px] font-heading font-bold uppercase tracking-wider text-white px-2.5 py-1 rounded-full ${item.color}`}>
                  {item.status}
                </span>
              </div>

              <h4 className="font-heading font-bold text-base text-brand-forest dark:text-white group-hover:text-brand-gold transition-colors">
                {item.day}
              </h4>
            </motion.div>
          ))}
        </div>

        {/* Advance Booking De-risking Note */}
        <div className="bg-brand-gold/10 border border-brand-gold/30 rounded-2xl p-6 flex items-start gap-4 text-neutral-800 dark:text-neutral-200">
          <AlertCircle className="w-6 h-6 text-brand-gold shrink-0 mt-1" />
          <div>
            <h4 className="font-heading font-bold text-base text-brand-forest dark:text-brand-gold mb-1">
              Advance Pre-Booking Priority
            </h4>
            <p className="font-body text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              To ensure 100% stock availability for your household or kitchen, we recommend placing WhatsApp pre-orders at least 48 hours prior to our Tuesday loading night. Pre-booked orders are prioritized during distribution.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
