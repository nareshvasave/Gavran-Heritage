'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].gallery;

  const [activeCategory, setActiveCategory] = useState<'all' | 'farm' | 'birds' | 'transport' | 'dish'>('all');
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string; desc: string } | null>(null);

  const galleryItems = [
    {
      id: 1,
      category: 'farm',
      src: '/images/hero_farm.png',
      title: 'Takli Dhokeshwar Rolling Pastures',
      desc: 'Free-range organic grazing hills at sunrise',
    },
    {
      id: 2,
      category: 'birds',
      src: '/images/gavran_hen.png',
      title: 'Purebred Gavrani Rooster & Hen',
      desc: 'Vibrantcomb, glossy iridescent plumage & high vitality',
    },
    {
      id: 3,
      category: 'transport',
      src: '/images/transport_vehicle.png',
      title: '450 KM Express Route Pickup',
      desc: 'Clean ventilated transport along Western Ghats',
    },
    {
      id: 4,
      category: 'dish',
      src: '/images/gourmet_dish.png',
      title: 'Authentic Maharashtrian Gavran Handi',
      desc: 'Gourmet rustic presentation with fresh bhakri',
    },
    {
      id: 5,
      category: 'farm',
      src: '/images/founder_naru.png',
      title: 'Founder Naru Inspecting Farm Stock',
      desc: 'Ethical trade standards & bird health monitoring in Dhadgaon',
    },
  ];

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 relative bg-white dark:bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
          {[
            { id: 'all', label: t.catAll },
            { id: 'farm', label: t.catFarm },
            { id: 'birds', label: t.catBirds },
            { id: 'transport', label: t.catTransport },
            { id: 'dish', label: t.catDish },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as typeof activeCategory)}
              className={`px-5 py-2.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider transition-all ${
                activeCategory === cat.id
                  ? 'bg-brand-forest text-brand-gold shadow-luxury border border-brand-gold'
                  : 'bg-brand-ivory dark:bg-brand-deep text-neutral-700 dark:text-neutral-300 hover:border-brand-gold border border-transparent'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedImage(item)}
                className="relative h-[300px] sm:h-[360px] rounded-3xl overflow-hidden shadow-luxury border border-brand-forest/10 dark:border-brand-mint/20 cursor-pointer group"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                  <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-forest flex items-center justify-center mb-2 shadow-luxury">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">
                    {item.title}
                  </h3>
                  <p className="font-body text-xs text-neutral-300 mt-1">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full bg-brand-dark rounded-3xl overflow-hidden border border-brand-gold/30 shadow-luxury">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-3 rounded-full bg-black/60 text-white hover:text-brand-gold transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="relative h-[400px] sm:h-[550px] w-full">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-6 bg-brand-forest text-white">
                <h3 className="font-heading font-bold text-xl text-brand-gold">
                  {selectedImage.title}
                </h3>
                <p className="font-body text-xs text-neutral-300 mt-1">
                  {selectedImage.desc}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
