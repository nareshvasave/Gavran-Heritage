'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { impactStats } from '@/data/communityData';
import { motion } from 'framer-motion';
import { Users, Briefcase, Heart, Globe, Award, TrendingUp } from 'lucide-react';

export const ImpactDashboard: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section id="impact" className="py-24 relative bg-brand-forest dark:bg-brand-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase px-4 py-1.5 rounded-full bg-black/40 border border-brand-gold/30 inline-block mb-3">
            COMMUNITY IMPACT DASHBOARD
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Uplifting Rural Economies & Empowering Families
          </h2>
          <p className="font-body text-base text-neutral-200 mt-4">
            Every order directly supports Adivasi farming families, women’s self-help groups, and local youth entrepreneurship.
          </p>
        </div>

        {/* Impact Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-black/30 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-brand-gold transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-black text-4xl text-gold-gradient">
                  {stat.number}
                </span>
                <div className="p-3 rounded-2xl bg-white/10 group-hover:bg-brand-gold/20 transition-colors">
                  {idx === 0 && <Users className="w-6 h-6 text-brand-gold" />}
                  {idx === 1 && <Briefcase className="w-6 h-6 text-brand-mint" />}
                  {idx === 2 && <Heart className="w-6 h-6 text-brand-gold" />}
                  {idx === 3 && <Globe className="w-6 h-6 text-brand-mint" />}
                </div>
              </div>

              <h3 className="font-heading font-bold text-lg text-white mb-2">
                {language === 'en' ? stat.label : stat.labelMr}
              </h3>
              <p className="font-body text-xs text-neutral-300 leading-relaxed">
                {language === 'en' ? stat.desc : stat.descMr}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
