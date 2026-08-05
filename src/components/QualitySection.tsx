'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion } from 'framer-motion';
import { ShieldCheck, HeartPulse, Sparkles, Droplets } from 'lucide-react';

export const QualitySection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].quality;

  const standards = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-gold" />,
      title: t.q1Title,
      desc: t.q1Desc,
    },
    {
      icon: <HeartPulse className="w-6 h-6 text-brand-mint" />,
      title: t.q2Title,
      desc: t.q2Desc,
    },
    {
      icon: <Sparkles className="w-6 h-6 text-brand-gold" />,
      title: t.q3Title,
      desc: t.q3Desc,
    },
    {
      icon: <Droplets className="w-6 h-6 text-brand-mint" />,
      title: t.q4Title,
      desc: t.q4Desc,
    },
  ];

  return (
    <section className="py-24 relative bg-brand-ivory dark:bg-brand-deep">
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

        {/* 4 Standards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {standards.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-brand-dark rounded-3xl p-8 border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury hover:border-brand-gold transition-all"
            >
              <div className="p-3 rounded-2xl bg-brand-forest/10 dark:bg-brand-mint/10 w-fit mb-6">
                {item.icon}
              </div>
              <h3 className="font-heading font-bold text-xl text-brand-forest dark:text-white mb-3">
                {item.title}
              </h3>
              <p className="font-body text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
