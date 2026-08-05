'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { usePortal } from '@/context/PortalContext';
import { traditionalRecipes, Recipe } from '@/data/communityData';
import { motion } from 'framer-motion';
import { Utensils, Clock, Users, BookOpen, Printer } from 'lucide-react';

export const RecipesSection: React.FC = () => {
  const { language } = useLanguage();
  const { setIsRecipeModalOpen, setSelectedRecipe } = usePortal();

  const handleOpenRecipe = (rec: Recipe) => {
    setSelectedRecipe(rec);
    setIsRecipeModalOpen(true);
  };

  return (
    <section id="recipes" className="py-24 relative bg-brand-ivory dark:bg-brand-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block mb-3">
            TRADITIONAL CULINARY HERITAGE
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white tracking-tight leading-tight">
            Authentic Native Chicken Recipes
          </h2>
          <p className="font-body text-base text-neutral-600 dark:text-neutral-300 mt-4">
            Preserving traditional Maharashtrian & Adivasi spice blends, slow-cooked curries, and festival preparations.
          </p>
        </div>

        {/* Recipes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {traditionalRecipes.map((rec) => {
            const title = language === 'en' ? rec.title : rec.titleMr;
            const desc = language === 'en' ? rec.description : rec.descriptionMr;

            return (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-brand-dark rounded-3xl overflow-hidden border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury hover:border-brand-gold transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={rec.image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-heading font-bold">
                    <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{rec.prepTime}</span>
                    </div>

                    <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full">
                      <Users className="w-3.5 h-3.5 text-brand-mint" />
                      <span>{rec.servings}</span>
                    </div>
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-brand-forest dark:text-white mb-2">
                      {title}
                    </h3>
                    <p className="font-body text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                      {desc}
                    </p>
                  </div>

                  <button
                    onClick={() => handleOpenRecipe(rec)}
                    className="w-full flex items-center justify-center gap-2 bg-brand-forest hover:bg-brand-dark text-brand-gold border border-brand-gold/30 py-3 rounded-xl font-heading font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>View Recipe & Ingredients</span>
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
