'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { getCompanyProfile, CompanyProfile } from '@/data/companyProfile';
import { 
  Award, 
  Quote, 
  Mail, 
  Phone, 
  Sparkles, 
  ShieldCheck, 
  Target, 
  Compass, 
  Globe, 
  Share2, 
  MessageCircle, 
  CheckCircle2
} from 'lucide-react';

export const LeadershipSection: React.FC = () => {
  const [profile, setProfile] = useState<CompanyProfile>(getCompanyProfile());

  useEffect(() => {
    setProfile(getCompanyProfile());
  }, []);

  const [activeLeaderTab, setActiveLeaderTab] = useState<'ceo' | 'coo'>('ceo');

  return (
    <section id="leadership" className="py-24 relative overflow-hidden bg-brand-ivory dark:bg-brand-deep">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-brand-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-brand-forest/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block mb-3">
            EXECUTIVE LEADERSHIP
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white tracking-tight leading-tight">
            Guided by Vision, Fueled by Integrity
          </h2>
          <p className="font-body text-base text-neutral-600 dark:text-neutral-300 mt-4">
            Meet the leaders driving {profile.businessName} towards sustainable community empowerment and uncompromised quality standards.
          </p>
        </div>

        {/* Leadership Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
          {profile.founders.map((leader, index) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="bg-white dark:bg-brand-dark rounded-3xl overflow-hidden border border-brand-gold/30 shadow-luxury flex flex-col justify-between group hover:border-brand-gold transition-all"
            >
              {/* Leader Header Image & Badge */}
              <div className="relative h-[420px] sm:h-[480px] w-full overflow-hidden bg-neutral-900">
                <Image
                  src={leader.photo}
                  alt={`${leader.name} - ${leader.designation}`}
                  fill
                  quality={95}
                  priority={index === 0}
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/30 to-transparent" />
                
                {/* Designation Pill */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                  <span className="px-4 py-2 rounded-full bg-brand-gold text-brand-forest font-heading font-extrabold text-xs uppercase tracking-wider shadow-md">
                    {leader.id === 'ceo' ? 'FOUNDER & CEO' : 'SECRETARY & COO'}
                  </span>
                </div>

                {/* Name & Title Overlay */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-tight">
                    {leader.name}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-brand-gold font-bold uppercase tracking-wider mt-1">
                    {leader.designation}
                  </p>
                </div>
              </div>

              {/* Leader Body Content */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                
                {/* Biography */}
                <p className="font-body text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {leader.bio}
                </p>

                {/* Quote Card */}
                <div className="p-5 rounded-2xl bg-brand-ivory dark:bg-brand-deep border-l-4 border-brand-gold shadow-sm">
                  <div className="flex items-start gap-2 mb-2">
                    <Quote className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                    <span className="font-heading font-extrabold text-xs uppercase tracking-wider text-brand-gold">Leadership Quote</span>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-brand-forest dark:text-brand-mint font-semibold italic leading-relaxed">
                    &ldquo;{leader.quote}&rdquo;
                  </p>
                </div>

                {/* Vision Statement */}
                <div className="p-5 rounded-2xl bg-brand-forest/5 dark:bg-white/5 border border-brand-forest/10 dark:border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-brand-gold" />
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-forest dark:text-white">Vision Statement</span>
                  </div>
                  <p className="font-body text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {leader.visionStatement}
                  </p>
                </div>

                {/* Direct Contact & Social Links */}
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${leader.email}`}
                      className="flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-300 hover:text-brand-gold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{leader.email}</span>
                    </a>
                    <span className="text-neutral-300 dark:text-neutral-700">•</span>
                    <a
                      href={`tel:${leader.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-300 hover:text-brand-gold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-brand-mint" />
                      <span>{leader.phone}</span>
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <a href={`https://wa.me/919420272066?text=Hi%20${encodeURIComponent(leader.name)}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-neutral-100 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 hover:text-brand-gold hover:scale-105 transition-all" title="WhatsApp Leader">
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    </a>
                    <a href={`mailto:${leader.email}`} className="p-2 rounded-xl bg-neutral-100 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 hover:text-brand-gold hover:scale-105 transition-all" title="Email Leader">
                      <Mail className="w-4 h-4 text-brand-gold" />
                    </a>
                    <a href="#" onClick={(e) => { e.preventDefault(); alert(`Contact ${leader.name} at ${leader.phone}`); }} className="p-2 rounded-xl bg-neutral-100 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 hover:text-brand-gold hover:scale-105 transition-all" title="Share Leader Profile">
                      <Share2 className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Executive Messages Section */}
        <div className="bg-brand-forest text-white rounded-3xl p-8 sm:p-12 border border-brand-gold/30 shadow-luxury">
          
          {/* Tabs Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between pb-8 mb-8 border-b border-white/20 gap-4">
            <div>
              <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase block mb-1">
                EXECUTIVE MESSAGES
              </span>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                Commitment to Quality & Customer Trust
              </h3>
            </div>

            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-black/30 border border-white/10">
              <button
                onClick={() => setActiveLeaderTab('ceo')}
                className={`px-4 py-2 rounded-xl font-heading font-bold text-xs uppercase transition-all ${
                  activeLeaderTab === 'ceo' ? 'bg-brand-gold text-brand-forest shadow-md' : 'text-white hover:text-brand-gold'
                }`}
              >
                Founder (CEO) Message
              </button>
              <button
                onClick={() => setActiveLeaderTab('coo')}
                className={`px-4 py-2 rounded-xl font-heading font-bold text-xs uppercase transition-all ${
                  activeLeaderTab === 'coo' ? 'bg-brand-gold text-brand-forest shadow-md' : 'text-white hover:text-brand-gold'
                }`}
              >
                Secretary (COO) Message
              </button>
            </div>
          </div>

          {/* Active Message Content */}
          {profile.founders.map(leader => {
            if ((activeLeaderTab === 'ceo' && leader.id === 'ceo') || (activeLeaderTab === 'coo' && leader.id === 'coo')) {
              return (
                <motion.div
                  key={leader.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-4 relative h-64 sm:h-80 rounded-2xl overflow-hidden border-2 border-brand-gold/30">
                    <Image
                      src={leader.photo}
                      alt={leader.name}
                      fill
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="font-heading font-bold text-lg text-white">{leader.name}</div>
                      <div className="text-xs text-brand-gold font-semibold">{leader.designation}</div>
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-brand-gold" />
                      <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-brand-gold">
                        {leader.messageHeading}
                      </h4>
                    </div>

                    <p className="font-body text-sm sm:text-base text-neutral-200 leading-relaxed italic">
                      &ldquo;{leader.message}&rdquo;
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                      <div className="flex items-center gap-2 text-xs text-neutral-300">
                        <ShieldCheck className="w-4 h-4 text-brand-gold" />
                        <span>100% Genuine Native Poultry Breed</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-brand-mint" />
                        <span>Direct Adivasi Farmer Welfare</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            }
            return null;
          })}

        </div>

      </div>
    </section>
  );
};
