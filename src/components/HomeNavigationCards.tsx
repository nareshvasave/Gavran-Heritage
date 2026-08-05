'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  UserCheck,
  BookOpen,
  Users,
  UtensilsCrossed,
  MapPin,
  Building2,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

const cards = [
  {
    title: 'Online Shop Catalog',
    desc: 'Browse 100% pure free-range native chicken, organic brown eggs & specialty cuts.',
    href: '/shop',
    icon: ShoppingBag,
    badge: 'Order Online',
    accentGold: true,
  },
  {
    title: 'Executive Leadership',
    desc: 'Meet Founder & CEO Naresh Gulabsing Vasave and Secretary & COO Tushar Gulabsing Vasave.',
    href: '/leadership',
    icon: UserCheck,
    badge: 'Founder & COO',
    accentGold: true,
  },
  {
    title: 'About Us & Story',
    desc: 'Learn about our origin in Panbari, Dhadgaon, our mission, vision, and core values.',
    href: '/about',
    icon: BookOpen,
    badge: 'Our Heritage',
    accentGold: false,
  },
  {
    title: 'Community Impact',
    desc: 'See how 350+ Adivasi tribal farming families are empowered through fair trade.',
    href: '/impact',
    icon: Users,
    badge: '350+ Families',
    accentGold: true,
  },
  {
    title: 'Traditional Recipes',
    desc: 'Explore authentic Maharashtrian Kala Mutton & Gavrani chicken curry guides.',
    href: '/recipes',
    icon: UtensilsCrossed,
    badge: 'Culinary Guide',
    accentGold: false,
  },
  {
    title: 'Wholesale & Hotels',
    desc: 'Bulk supply solutions for commercial hotels, restaurants, caterers & distributors.',
    href: '/wholesale',
    icon: Building2,
    badge: 'Commercial B2B',
    accentGold: true,
  },
  {
    title: 'Quality & Biosecurity',
    desc: 'Inspect our 6-step biosecurity supply chain, natural feeding & cold-chain packaging.',
    href: '/quality',
    icon: ShieldCheck,
    badge: '100% Pure',
    accentGold: false,
  },
  {
    title: 'Contact & Google Maps',
    desc: 'Get in touch, view registered address in Nandurbar, or open Google Maps directions.',
    href: '/contact',
    icon: MapPin,
    badge: 'Dhadgaon Hub',
    accentGold: true,
  },
];

export const HomeNavigationCards: React.FC = () => {
  return (
    <section className="py-20 relative bg-transparent z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="section-chip inline-flex mb-5">
            EXPLORE OUR PLATFORM
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight text-shadow-strong">
            Discover Dedicated<br />
            <span className="text-gold-gradient" style={{ WebkitTextFillColor: 'transparent' }}>Brand Hubs</span>
          </h2>
          <p className="font-body text-sm text-white/55 mt-4 leading-relaxed"
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
            Every section is a dedicated full page — click to explore the complete experience.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.06, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={card.href}
                  className="glass-card group flex flex-col h-full p-6 no-underline"
                  style={{ minHeight: '220px' }}
                >
                  {/* Top Row */}
                  <div className="flex items-center justify-between mb-5 relative z-10">
                    {/* Icon */}
                    <div
                      className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: card.accentGold
                          ? 'rgba(212,160,23,0.12)'
                          : 'rgba(82,183,136,0.12)',
                        border: `1px solid ${card.accentGold ? 'rgba(212,160,23,0.25)' : 'rgba(82,183,136,0.25)'}`,
                      }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: card.accentGold ? '#D4A017' : '#52B788' }}
                      />
                    </div>

                    {/* Badge */}
                    <span
                      className={`text-[9px] font-heading font-black uppercase tracking-[0.12em] px-2.5 py-1 rounded-full ${
                        card.accentGold
                          ? 'bg-brand-gold/12 text-brand-goldLight border border-brand-gold/25'
                          : 'bg-brand-mint/12 text-brand-mintLight border border-brand-mint/25'
                      }`}
                      style={{ backdropFilter: 'blur(4px)' }}
                    >
                      {card.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 relative z-10">
                    <h3 className="font-heading font-black text-base text-white leading-tight mb-2.5 group-hover:text-brand-goldLight transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="font-body text-[12px] text-white/55 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  {/* CTA Footer */}
                  <div
                    className="relative z-10 flex items-center justify-between pt-4 mt-4"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
                  >
                    <span className="font-heading font-bold text-[10px] uppercase tracking-[0.1em] text-white/40 group-hover:text-brand-goldLight transition-colors duration-300">
                      Open Dedicated Page
                    </span>
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-brand-gold/20 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/40 group-hover:text-brand-goldLight transition-colors duration-300" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
