'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { communityStories, Story } from '@/data/communityData';
import { motion } from 'framer-motion';
import { Play, Users, Award, ChevronRight } from 'lucide-react';

export const StoriesSection: React.FC = () => {
  const { language } = useLanguage();
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  return (
    <section id="stories" className="py-24 relative bg-white dark:bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block mb-3">
            COMMUNITY & ENTREPRENEURSHIP STORIES
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white tracking-tight leading-tight">
            Voices of Our Farmers & Women Leaders
          </h2>
          <p className="font-body text-base text-neutral-600 dark:text-neutral-300 mt-4">
            Discover how local self-help groups and young entrepreneurs are building self-reliance through sustainable native poultry trade.
          </p>
        </div>

        {/* Story Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {communityStories.map((story) => {
            const title = language === 'en' ? story.title : story.titleMr;
            const category = language === 'en' ? story.category : story.categoryMr;
            const role = language === 'en' ? story.authorRole : story.authorRoleMr;
            const summary = language === 'en' ? story.summary : story.summaryMr;

            return (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-brand-ivory dark:bg-brand-deep rounded-3xl overflow-hidden border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury hover:border-brand-gold transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={story.image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/90 via-transparent to-transparent" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 bg-brand-gold text-brand-forest font-heading font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-luxury">
                    {category}
                  </span>

                  {/* Play Video Trigger */}
                  <button
                    onClick={() => setSelectedStory(story)}
                    className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/60 backdrop-blur-md border border-brand-gold text-brand-gold flex items-center justify-center hover:scale-110 transition-transform shadow-gold-glow"
                  >
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </button>
                </div>

                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-brand-forest dark:text-white mb-2">
                      {title}
                    </h3>
                    <p className="font-body text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                      {summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                    <div>
                      <div className="font-heading font-bold text-sm text-brand-forest dark:text-brand-gold">
                        {story.author}
                      </div>
                      <div className="font-body text-[11px] text-neutral-500">
                        {role}
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedStory(story)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-forest dark:text-brand-gold hover:underline"
                    >
                      <span>Watch Story</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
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
