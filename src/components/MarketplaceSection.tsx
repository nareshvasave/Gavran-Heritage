'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { marketplaceItems } from '@/data/communityData';
import { motion } from 'framer-motion';
import { ShoppingBag, Sparkles, CheckCircle2 } from 'lucide-react';

export const MarketplaceSection: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section id="marketplace" className="py-24 relative bg-white dark:bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block mb-3">
            FUTURE READY COMMUNITY MARKETPLACE
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white tracking-tight leading-tight">
            Pure Forest & Organic Farm Produce
          </h2>
          <p className="font-body text-base text-neutral-600 dark:text-neutral-300 mt-4">
            Supporting Adivasi gatherers and women farmers by bringing wild honey, indigenous millets, and organic spices directly to your doorstep.
          </p>
        </div>

        {/* Marketplace Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {marketplaceItems.map((item) => {
            const name = language === 'en' ? item.name : item.nameMr;
            const producer = language === 'en' ? item.producer : item.producerMr;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-brand-ivory dark:bg-brand-deep rounded-3xl overflow-hidden border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury hover:border-brand-gold transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  <span className="absolute top-4 left-4 bg-brand-gold text-brand-forest font-heading font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-luxury">
                    {item.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-extrabold text-lg text-brand-forest dark:text-white mb-1">
                      {name}
                    </h3>
                    <p className="font-body text-xs text-brand-mint font-semibold mb-4">
                      Sourced by: {producer}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between mb-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                      <span className="font-heading font-black text-2xl text-brand-forest dark:text-brand-gold">
                        ₹{item.price}
                      </span>
                      <span className="font-body text-xs text-neutral-500">{item.unit}</span>
                    </div>

                    <a
                      href={`https://wa.me/919420272066?text=Hi%20Gavran%20Heritage,%20I%20want%20to%20order%20the%20community%20produce:%20${encodeURIComponent(name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-brand-forest text-white py-3 rounded-xl font-heading font-bold text-xs uppercase tracking-wider shadow-sm hover:bg-brand-dark transition-all"
                    >
                      <ShoppingBag className="w-4 h-4 text-brand-gold" />
                      <span>Order on WhatsApp</span>
                    </a>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
