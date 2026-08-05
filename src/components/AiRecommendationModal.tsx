'use client';

import React, { useState } from 'react';
import { usePortal } from '@/context/PortalContext';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { enterpriseTranslations } from '@/data/enterpriseTranslations';
import { products } from '@/data/products';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Check, ShoppingBag, ArrowRight } from 'lucide-react';

export const AiRecommendationModal: React.FC = () => {
  const { isAiRecommendationOpen, setIsAiRecommendationOpen } = usePortal();
  const { language } = useLanguage();
  const { addToCart } = useCart();
  const t = enterpriseTranslations[language].aiAssistant;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [buyerType, setBuyerType] = useState<string>('household');
  const [cutPreference, setCutPreference] = useState<string>('curry');

  if (!isAiRecommendationOpen) return null;

  const getRecommendedProduct = () => {
    if (buyerType === 'caterer') return products[5]; // Wholesale batch
    if (cutPreference === 'live') return products[0]; // Live hen
    if (cutPreference === 'boneless') return products[2]; // Boneless fillets
    return products[1]; // Curry cut
  };

  const recommended = getRecommendedProduct();

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative max-w-xl w-full bg-brand-dark text-white rounded-3xl p-6 sm:p-8 border-2 border-brand-gold shadow-luxury"
      >
        <button
          onClick={() => setIsAiRecommendationOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-neutral-300 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-brand-gold animate-spin-slow" />
          <span className="font-heading font-extrabold text-xs uppercase tracking-widest text-brand-gold">
            {t.badge}
          </span>
        </div>

        <h3 className="font-heading font-extrabold text-2xl text-white mb-2">
          {t.title}
        </h3>
        <p className="font-body text-xs text-neutral-300 mb-6">
          {t.subtitle}
        </p>

        {step === 1 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm text-brand-gold uppercase tracking-wider">
              {t.q1Title}
            </h4>
            <div className="space-y-2">
              {[
                { id: 'household', label: t.q1Option1 },
                { id: 'restaurant', label: t.q1Option2 },
                { id: 'caterer', label: t.q1Option3 },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => { setBuyerType(opt.id); setStep(2); }}
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:border-brand-gold text-left font-heading font-bold text-sm text-white flex items-center justify-between group"
                >
                  <span>{opt.label}</span>
                  <ArrowRight className="w-4 h-4 text-brand-gold group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm text-brand-gold uppercase tracking-wider">
              {t.q2Title}
            </h4>
            <div className="space-y-2">
              {[
                { id: 'curry', label: t.q2Option1 },
                { id: 'boneless', label: t.q2Option2 },
                { id: 'live', label: t.q2Option3 },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => { setCutPreference(opt.id); setStep(3); }}
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:border-brand-gold text-left font-heading font-bold text-sm text-white flex items-center justify-between group"
                >
                  <span>{opt.label}</span>
                  <ArrowRight className="w-4 h-4 text-brand-gold group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-white/10 border border-brand-gold/40">
              <span className="text-[10px] font-heading font-bold text-brand-gold uppercase tracking-widest block mb-1">
                {t.recommendTitle}
              </span>
              <h4 className="font-heading font-extrabold text-lg text-white">
                {language === 'en' ? recommended.name : recommended.nameMr}
              </h4>
              <p className="font-body text-xs text-neutral-300 mt-1">
                {language === 'en' ? recommended.description : recommended.descriptionMr}
              </p>
              <div className="font-heading font-black text-2xl text-brand-gold mt-3">
                ₹{recommended.price} <span className="text-xs font-normal text-neutral-300">({recommended.weight})</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-3 rounded-xl border border-white/20 text-xs font-bold text-neutral-300"
              >
                Reset
              </button>

              <button
                onClick={() => {
                  addToCart(recommended);
                  setIsAiRecommendationOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-brand-forest to-brand-gold text-white py-3 rounded-xl font-heading font-extrabold text-xs uppercase shadow-gold-glow"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.cta}</span>
              </button>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
};
