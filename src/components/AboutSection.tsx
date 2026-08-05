'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { getCompanyProfile, CompanyProfile } from '@/data/companyProfile';
import { 
  Target, 
  Eye, 
  Compass, 
  CheckCircle2, 
  Award, 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  Cpu, 
  HeartHandshake,
  Clock,
  Sparkles
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [profile, setProfile] = useState<CompanyProfile>(getCompanyProfile());

  useEffect(() => {
    setProfile(getCompanyProfile());
  }, []);

  const timelineEvents = [
    { year: '2021', title: 'Grassroots Initiative', desc: 'Started with 50 traditional free-range native hens in Panbari village, Dhadgaon, Nandurbar.' },
    { year: '2022', title: 'Community Network', desc: 'Partnered with over 50 local Adivasi farmers to establish fair-trade native poultry rearing.' },
    { year: '2023', title: 'Cold-Chain Deployment', desc: 'Introduced hygienic vacuum packaging and temperature-controlled delivery vehicles.' },
    { year: '2024', title: 'Digital Enterprise', desc: 'Launched web & WhatsApp 1-click ordering system with live GPS location tracking.' },
    { year: '2026', title: 'Pan-Maharashtra Brand', desc: 'Empowering 350+ tribal rearers and serving thousands of loyal retail & wholesale customers.' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-brand-ivory dark:bg-brand-deep">
      <div className="max-w-[1440px] 2xl:max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12 space-y-24">
        
        {/* Main Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block mb-3">
            ABOUT {profile.businessName.toUpperCase()}
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white tracking-tight leading-tight">
            Our Story, Mission & Unwavering Commitment
          </h2>
          <p className="font-body text-base text-neutral-600 dark:text-neutral-300 mt-4 leading-relaxed">
            {profile.story}
          </p>
        </div>

        {/* Who We Are & Story Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 relative"
          >
            <div className="relative h-[450px] sm:h-[520px] w-full rounded-3xl overflow-hidden shadow-luxury border-2 border-brand-gold/30 group">
              <Image
                src="/images/hero_farm.png"
                alt="Gavran Heritage Poultry Free Range Farm"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/90 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/60 backdrop-blur-md rounded-2xl border border-white/20 text-white">
                <span className="font-body text-xs font-semibold text-brand-gold uppercase tracking-widest block">
                  ORIGIN & HERITAGE
                </span>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-white mt-1">
                  Pure Indigenous Breeds from Dhadgaon
                </h3>
                <p className="font-body text-xs text-neutral-300 mt-1">
                  Panbari (Utarpada), Post Talai, Taluka Dhadgaon, District Nandurbar, Maharashtra.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-brand-gold font-heading font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Who We Are
            </div>
            <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-brand-forest dark:text-white leading-tight">
              Preserving Native Breeds, Empowering Local Communities
            </h3>
            <p className="font-body text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {profile.businessName} is a pioneer in premium indigenous poultry. We specialize in raising authentic free-range native chickens on natural herbal feeds, far removed from industrial commercial hatcheries.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white dark:bg-brand-dark border border-brand-forest/10 dark:border-white/10 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-brand-gold mb-2" />
                <h4 className="font-heading font-bold text-sm text-brand-forest dark:text-white">Quality Promise</h4>
                <p className="font-body text-xs text-neutral-500 dark:text-neutral-400 mt-1">Zero growth hormones, synthetic antibiotics, or chemical feeds.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-brand-dark border border-brand-forest/10 dark:border-white/10 shadow-sm">
                <Users className="w-5 h-5 text-brand-mint mb-2" />
                <h4 className="font-heading font-bold text-sm text-brand-forest dark:text-white">Community First</h4>
                <p className="font-body text-xs text-neutral-500 dark:text-neutral-400 mt-1">{profile.communityImpact}</p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-white dark:bg-brand-dark border-2 border-brand-forest/20 dark:border-brand-mint/20 shadow-luxury flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-brand-forest/10 text-brand-forest dark:text-brand-mint flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <span className="font-heading font-bold text-xs uppercase tracking-widest text-brand-gold block mb-1">
                OUR PURPOSE
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white mb-4">
                Our Mission
              </h3>
              <p className="font-body text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                &ldquo;{profile.mission}&rdquo;
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-white dark:bg-brand-dark border-2 border-brand-gold/30 shadow-luxury flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 text-brand-gold flex items-center justify-center mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <span className="font-heading font-bold text-xs uppercase tracking-widest text-brand-gold block mb-1">
                OUR ASPIRATION
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white mb-4">
                Our Vision
              </h3>
              <p className="font-body text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                &ldquo;{profile.vision}&rdquo;
              </p>
            </div>
          </motion.div>

        </div>

        {/* Core Values Grid */}
        <div className="bg-brand-forest text-white rounded-3xl p-8 sm:p-12 border border-brand-gold/30 shadow-luxury">
          <div className="flex items-center gap-3 mb-8">
            <Compass className="w-6 h-6 text-brand-gold" />
            <div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                Core Business Values
              </h3>
              <p className="font-body text-xs text-neutral-300 mt-1">The foundational principles that guide every decision at {profile.businessName}.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {profile.coreValues.map((val, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-4 rounded-2xl bg-black/20 border border-white/10 hover:border-brand-gold transition-all">
                <CheckCircle2 className="w-6 h-6 text-brand-gold mb-2" />
                <span className="font-heading font-bold text-xs sm:text-sm text-white">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Grid */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-wider block mb-2">WHY CHOOSE US</span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-brand-forest dark:text-white">
              The Gavran Heritage Advantage
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {profile.whyChooseUs.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-brand-dark border border-brand-forest/10 dark:border-brand-mint/20 shadow-sm hover:shadow-luxury hover:border-brand-gold transition-all">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="font-heading font-bold text-sm text-brand-forest dark:text-white mb-2">{item.title}</h4>
                <p className="font-body text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Business Journey Timeline */}
        <div className="p-8 sm:p-12 rounded-3xl bg-brand-ivory dark:bg-brand-deep border border-brand-gold/30">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-wider block mb-2">BUSINESS TIMELINE</span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-brand-forest dark:text-white">
              Our Journey of Growth & Innovation
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {timelineEvents.map((t, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-brand-dark border border-neutral-200 dark:border-neutral-800 space-y-2 relative">
                <span className="font-heading font-black text-xl text-brand-gold block">{t.year}</span>
                <h4 className="font-heading font-bold text-sm text-brand-forest dark:text-white">{t.title}</h4>
                <p className="font-body text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
