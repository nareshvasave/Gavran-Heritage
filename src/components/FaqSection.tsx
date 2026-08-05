'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].faq;

  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: t.q1, a: t.a1 },
    { q: t.q2, a: t.a2 },
    { q: t.q3, a: t.a3 },
    { q: t.q4, a: t.a4 },
  ];

  const filteredFaqs = faqs.filter(
    (item) =>
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 relative bg-white dark:bg-brand-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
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

        {/* Search Bar */}
        <div className="relative mb-10">
          <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-4" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.placeholder}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-forest/10 dark:border-brand-mint/20 bg-brand-ivory dark:bg-brand-deep text-sm sm:text-base focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white shadow-sm"
          />
        </div>

        {/* Accordion Items */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-brand-ivory dark:bg-brand-deep border border-brand-forest/10 dark:border-brand-mint/20 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-heading font-bold text-base sm:text-lg text-brand-forest dark:text-white hover:text-brand-gold transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-brand-gold shrink-0" />
                      <span>{faq.q}</span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-gold shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-6 pt-2 font-body text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 border-t border-brand-forest/5 dark:border-white/5 leading-relaxed"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-neutral-500 font-body text-sm">
              No matching questions found. Feel free to ask us directly on WhatsApp!
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
