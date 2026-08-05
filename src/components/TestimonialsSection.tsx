'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].testimonials;

  const testimonials = [
    {
      quote: t.t1Quote,
      name: t.t1Name,
      role: t.t1Role,
      rating: 5,
    },
    {
      quote: t.t2Quote,
      name: t.t2Name,
      role: t.t2Role,
      rating: 5,
    },
    {
      quote: t.t3Quote,
      name: t.t3Name,
      role: t.t3Role,
      rating: 5,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 relative bg-brand-ivory dark:bg-brand-deep">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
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

        {/* Testimonial Card Slider */}
        <div className="relative bg-brand-forest text-white rounded-3xl p-8 sm:p-14 border border-brand-gold/30 shadow-luxury-hover">
          <Quote className="w-12 h-12 text-brand-gold/40 mb-6" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="min-h-[180px] flex flex-col justify-between"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 text-brand-gold mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="font-heading font-bold text-lg sm:text-2xl text-white italic leading-relaxed mb-8">
                &ldquo;{testimonials[currentIndex].quote}&rdquo;
              </p>

              {/* Author Details */}
              <div>
                <h4 className="font-heading font-extrabold text-xl text-brand-gold">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="font-body text-xs text-neutral-300 mt-0.5">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/20">
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === idx ? 'w-8 bg-brand-gold' : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prevTestimonial}
                className="p-3 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-forest transition-colors text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-3 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-forest transition-colors text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
