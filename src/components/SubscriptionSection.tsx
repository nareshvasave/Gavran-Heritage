'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { enterpriseTranslations } from '@/data/enterpriseTranslations';
import { motion } from 'framer-motion';
import { RefreshCw, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const SubscriptionSection: React.FC = () => {
  const { language } = useLanguage();
  const t = enterpriseTranslations[language].subscriptions;

  return (
    <section id="subscriptions" className="py-24 relative bg-white dark:bg-brand-dark">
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

        {/* Subscriptions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Plan 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-ivory dark:bg-brand-deep rounded-3xl p-8 border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury hover:border-brand-gold transition-all relative"
          >
            <div className="absolute top-6 right-6 bg-brand-gold text-brand-forest font-heading font-extrabold text-xs uppercase tracking-wider px-3 py-1 rounded-full">
              {t.plan1Discount}
            </div>

            <div className="p-3 rounded-2xl bg-brand-forest text-brand-gold w-fit mb-6">
              <RefreshCw className="w-6 h-6" />
            </div>

            <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white mb-2">
              {t.plan1Title}
            </h3>
            <p className="font-body text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
              {t.plan1Desc}
            </p>

            <div className="space-y-2 mb-8 text-xs font-semibold text-neutral-700 dark:text-neutral-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-mint" /> Priority weekend slot assignment
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-mint" /> Cancel or pause anytime in 1 click
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-mint" /> Free vacuum packaging included
              </div>
            </div>

            <a
              href="https://wa.me/919420272066?text=Hi%20Gavran%20Heritage,%20I%20want%20to%20subscribe%20to%20the%20Household%20Weekly%20Fresh%20Pack."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-brand-forest hover:bg-brand-dark text-white py-3.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider shadow-sm"
            >
              <span>{t.ctaSubscribe}</span>
            </a>
          </motion.div>

          {/* Plan 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-brand-forest text-white rounded-3xl p-8 border-2 border-brand-gold shadow-luxury-hover relative"
          >
            <div className="absolute top-6 right-6 bg-brand-gold text-brand-forest font-heading font-extrabold text-xs uppercase tracking-wider px-3 py-1 rounded-full">
              {t.plan2Discount}
            </div>

            <div className="p-3 rounded-2xl bg-brand-gold text-brand-forest w-fit mb-6">
              <Zap className="w-6 h-6" />
            </div>

            <h3 className="font-heading font-extrabold text-2xl text-white mb-2">
              {t.plan2Title}
            </h3>
            <p className="font-body text-sm text-neutral-200 leading-relaxed mb-6">
              {t.plan2Desc}
            </p>

            <div className="space-y-2 mb-8 text-xs font-semibold text-neutral-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" /> Dedicated account manager & custom invoicing
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" /> Twice-weekly express kitchen delivery
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" /> Uniform portion sizing guaranteed
              </div>
            </div>

            <a
              href="https://wa.me/919420272066?text=Hi%20Gavran%20Heritage,%20I%20am%20a%20Chef/Restaurant%20inquiring%20about%20the%20Chef%20Kitchen%20Priority%20Plan."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-gold to-[#F3C649] text-brand-forest py-3.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider shadow-luxury hover:scale-[1.02] transition-transform"
            >
              <span>{t.ctaSubscribe}</span>
            </a>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
