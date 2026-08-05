'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion } from 'framer-motion';
import { Check, X, Award, Scale, MapPin, Feather } from 'lucide-react';

export const BreedSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].hens;

  const comparisonRows = [
    {
      feat: t.feat1,
      gavrani: t.gavrani1,
      hybrid: t.hybrid1,
    },
    {
      feat: t.feat2,
      gavrani: t.gavrani2,
      hybrid: t.hybrid2,
    },
    {
      feat: t.feat3,
      gavrani: t.gavrani3,
      hybrid: t.hybrid3,
    },
    {
      feat: t.feat4,
      gavrani: t.gavrani4,
      hybrid: t.hybrid4,
    },
  ];

  return (
    <section id="hens" className="py-24 relative bg-white dark:bg-brand-dark">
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

        {/* Top Info Banner & Photography Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Close-Up Hen Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative h-[400px] sm:h-[480px] rounded-3xl overflow-hidden shadow-luxury border-2 border-brand-gold/20"
          >
            <Image
              src="/images/gavran_hen.png"
              alt="Purebred Gavran Hen Close-up"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold text-brand-forest font-heading font-bold text-xs rounded-full mb-2 uppercase tracking-wider">
                <Award className="w-4 h-4" /> 100% Native Breed Guaranteed
              </div>
              <h3 className="font-heading font-bold text-2xl text-white">
                Takli Dhokeshwar Heritage Stock
              </h3>
              <p className="font-body text-xs text-neutral-300 mt-1">
                Naturally vibrant plumage, firm leg density, and peak natural vitality.
              </p>
            </div>
          </motion.div>

          {/* Key Metric Highlights */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            <div className="p-6 rounded-2xl bg-brand-ivory dark:bg-brand-deep border border-brand-forest/10 dark:border-brand-mint/20 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-brand-forest text-brand-gold shrink-0">
                <Scale className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg text-brand-forest dark:text-white">
                  {t.weightRange}
                </h4>
                <p className="font-body text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-1 leading-relaxed">
                  Ideal culinary weight range ensures tender muscle texture, natural bone density, and optimal fat distribution without artificial water retention.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-ivory dark:bg-brand-deep border border-brand-forest/10 dark:border-brand-mint/20 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-brand-forest text-brand-mint shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg text-brand-forest dark:text-white">
                  {t.origin}
                </h4>
                <p className="font-body text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-1 leading-relaxed">
                  Raised on organic open pastures in Takli Dhokeshwar, where birds roam freely under natural sunlight with continuous access to clean spring water and fresh green feed.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-ivory dark:bg-brand-deep border border-brand-forest/10 dark:border-brand-mint/20 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-brand-gold text-brand-forest shrink-0">
                <Feather className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg text-brand-forest dark:text-white">
                  Zero Hybrid Contamination
                </h4>
                <p className="font-body text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-1 leading-relaxed">
                  We maintain strict genetic purity standards. Our birds are never cross-bred with commercial broilers or caged laying hens.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Comparison Matrix Table */}
        <div className="bg-brand-ivory dark:bg-brand-deep rounded-3xl p-6 sm:p-10 border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="grid grid-cols-12 gap-4 pb-4 border-b border-neutral-300 dark:border-neutral-700 font-heading font-extrabold text-sm uppercase tracking-wider text-neutral-500">
              <div className="col-span-3">{t.colMetric}</div>
              <div className="col-span-5 text-brand-forest dark:text-brand-gold flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-mint" /> {t.colGavrani}
              </div>
              <div className="col-span-4 text-rose-600 dark:text-rose-400 flex items-center gap-2">
                <X className="w-4 h-4 text-rose-500" /> {t.colHybrid}
              </div>
            </div>

            {comparisonRows.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 gap-4 py-5 border-b border-neutral-200 dark:border-neutral-800/80 items-center font-body text-xs sm:text-sm hover:bg-white/40 dark:hover:bg-white/5 transition-colors px-2 rounded-xl"
              >
                <div className="col-span-3 font-heading font-bold text-brand-forest dark:text-white">
                  {row.feat}
                </div>
                <div className="col-span-5 text-neutral-800 dark:text-neutral-200 font-medium flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-mint mt-1.5 shrink-0" />
                  <span>{row.gavrani}</span>
                </div>
                <div className="col-span-4 text-neutral-500 dark:text-neutral-400 flex items-start gap-2 italic">
                  <span className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                  <span>{row.hybrid}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
