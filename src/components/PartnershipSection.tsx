'use client';

import React from 'react';
import { usePortal } from '@/context/PortalContext';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { Users, Heart, Store, Truck, Briefcase, ArrowRight } from 'lucide-react';

export const PartnershipSection: React.FC = () => {
  const { setIsPartnerRegistrationOpen } = usePortal();

  const programs = [
    {
      title: "Women's Self Help Group (SHG) Partner",
      desc: "Establish a women-led village distribution node or retail store with guaranteed weekly margins and inventory support.",
      icon: <Heart className="w-6 h-6 text-brand-gold" />,
    },
    {
      title: "Village Ambassador Program",
      desc: "Represent Gavran Heritage Poultry in your village community, coordinating weekly pre-orders and customer handovers.",
      icon: <Users className="w-6 h-6 text-brand-mint" />,
    },
    {
      title: "Retail Shop & Meat Outlet Registration",
      desc: "Get direct priority shipments of pure native birds and dressed cuts to upgrade your meat shop sales.",
      icon: <Store className="w-6 h-6 text-brand-gold" />,
    },
    {
      title: "Youth Entrepreneurship Logistics",
      desc: "Join our eco-friendly transport network with specialized crate vehicles and route management support.",
      icon: <Truck className="w-6 h-6 text-brand-mint" />,
    },
  ];

  return (
    <section id="partners" className="py-24 relative bg-brand-ivory dark:bg-brand-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block mb-3">
            COMMUNITY ENGAGEMENT & PARTNERSHIPS
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white tracking-tight leading-tight">
            Grow With Us: Become a Partner Today
          </h2>
          <p className="font-body text-base text-neutral-600 dark:text-neutral-300 mt-4">
            We provide training, inventory support, biosecurity tools, and fair profit-sharing for local entrepreneurs.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {programs.map((prog, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-brand-dark rounded-3xl p-8 border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury hover:border-brand-gold transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="p-3 rounded-2xl bg-brand-forest/10 dark:bg-white/10 w-fit mb-6">
                  {prog.icon}
                </div>
                <h3 className="font-heading font-extrabold text-xl text-brand-forest dark:text-white mb-2">
                  {prog.title}
                </h3>
                <p className="font-body text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                  {prog.desc}
                </p>
              </div>

              <button
                onClick={() => setIsPartnerRegistrationOpen(true)}
                className="w-full flex items-center justify-center gap-2 bg-brand-forest text-brand-gold py-3.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider shadow-sm hover:bg-brand-dark transition-all"
              >
                <span>Apply for This Program</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
