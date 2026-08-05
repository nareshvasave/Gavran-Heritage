'use client';

import React from 'react';
import Image from 'next/image';
import { usePortal } from '@/context/PortalContext';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { X, Clock, Users, CheckCircle2, Printer } from 'lucide-react';

export const RecipeModal: React.FC = () => {
  const { isRecipeModalOpen, setIsRecipeModalOpen, selectedRecipe } = usePortal();
  const { language } = useLanguage();

  if (!isRecipeModalOpen || !selectedRecipe) return null;

  const title = language === 'en' ? selectedRecipe.title : selectedRecipe.titleMr;
  const desc = language === 'en' ? selectedRecipe.description : selectedRecipe.descriptionMr;
  const ingredients = language === 'en' ? selectedRecipe.ingredients : selectedRecipe.ingredientsMr;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative max-w-2xl w-full bg-white dark:bg-brand-dark rounded-3xl p-6 sm:p-8 border border-brand-gold/30 shadow-luxury max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={() => setIsRecipeModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-6">
          <Image
            src={selectedRecipe.image}
            alt={title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="text-[10px] font-heading font-extrabold text-brand-gold uppercase tracking-widest bg-black/40 px-2.5 py-1 rounded-full">
              TRADITIONAL CULINARY HERITAGE
            </span>
            <h3 className="font-heading font-bold text-2xl text-white mt-1">
              {title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs font-heading font-bold text-brand-forest dark:text-brand-gold mb-6 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>Prep: {selectedRecipe.prepTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>Servings: {selectedRecipe.servings}</span>
          </div>
        </div>

        <p className="font-body text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6">
          {desc}
        </p>

        <div className="space-y-3 mb-8">
          <h4 className="font-heading font-extrabold text-sm text-brand-forest dark:text-white uppercase tracking-wider">
            Ingredient Checklist:
          </h4>
          <div className="space-y-2">
            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-neutral-800 dark:text-neutral-200">
                <CheckCircle2 className="w-4 h-4 text-brand-mint shrink-0" />
                <span>{ing}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="w-full flex items-center justify-center gap-2 bg-brand-forest text-brand-gold py-3.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider shadow-sm"
        >
          <Printer className="w-4 h-4" />
          <span>Print Recipe Card</span>
        </button>

      </motion.div>
    </div>
  );
};
