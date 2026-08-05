'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Quote,
  Mail,
  CheckCircle2,
  MessageCircle,
  ArrowUpRight,
  UserCheck,
  Award,
} from 'lucide-react';

const leaders = [
  {
    id: 'ceo',
    name: 'Naresh Gulabsing Vasave',
    designation: 'Founder & Chief Executive Officer',
    photo: '/images/founder_naresh.jpg',
    badge: 'FOUNDER & CEO',
    tagline: 'Visionary · Pioneer · Community Builder',
    quote: 'Build trust through uncompromised native quality, transparent business ethics, and empowering our indigenous Adivasi farming communities.',
    shortBio: 'Visionary leader pioneering sustainable indigenous poultry farming, fair trade farmer welfare, and high-tech digital supply chain integration across Nandurbar.',
    highlights: [
      '100% Free-Range Native Breed Guarantee',
      'Direct Adivasi Community Upliftment',
      'Transparent Fair-Trade Farmer Pricing',
    ],
    whatsappMsg: 'Hi Naresh Sir, I want to connect regarding Gavran Heritage Poultry.',
    email: 'gavranheritage@gmail.com',
    accentColor: '#D4A017',
    accentColorDim: 'rgba(212,160,23,0.15)',
  },
  {
    id: 'coo',
    name: 'Tushar Gulabsing Vasave',
    designation: 'Secretary & Chief Operating Officer',
    photo: '/images/coo_tushar.png',
    badge: 'SECRETARY & COO',
    tagline: 'Operations · Logistics · Quality Control',
    quote: 'Operational perfection, strict biosecurity, and prompt customer delivery are the non-negotiable pillars of our daily commitment.',
    shortBio: 'Operations strategist managing daily flock health, biosecurity protocols, temperature-controlled cold-chain logistics, and automated order fulfillment.',
    highlights: [
      '2-Hour Express Cold-Chain Logistics',
      'Strict Biosecurity & Vacuum Packaging',
      'Live GPS Tracking & Instant Updates',
    ],
    whatsappMsg: 'Hi Tushar Sir, I want to connect regarding Gavran Heritage Operations.',
    email: 'gavranheritage@gmail.com',
    accentColor: '#52B788',
    accentColorDim: 'rgba(82,183,136,0.15)',
  },
];

export const HomeLeadershipSection: React.FC = () => {
  return (
    <section id="leadership-home" className="py-20 relative overflow-hidden bg-transparent z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="section-chip inline-flex mb-5">
            <UserCheck className="w-3 h-3" />
            EXECUTIVE LEADERSHIP & FOUNDERS
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-[1.05] text-shadow-strong">
            Guided by Vision,<br />
            <span className="text-gold-gradient" style={{ WebkitTextFillColor: 'transparent' }}>
              Integrity & Passion
            </span>
          </h2>
          <p className="font-body text-sm text-white/55 mt-4 leading-relaxed"
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
            Meet the founding team driving Gavran Heritage towards India&apos;s most trusted native poultry brand.
          </p>
        </div>

        {/* Leadership Cards — Horizontal Layout */}
        <div className="space-y-8">
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0.6) 100%)',
                backdropFilter: 'blur(40px)',
                WebkitBackdropFilter: 'blur(40px)',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.07)',
              }}
            >
              {/* Hover border */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ border: `1px solid ${leader.accentColor}55`, boxShadow: `0 0 40px ${leader.accentColor}15` }}
              />

              {/* Gold top line accent */}
              <div className="absolute top-0 left-12 right-12 h-px pointer-events-none"
                style={{ background: `linear-gradient(90deg, transparent, ${leader.accentColor}80, transparent)` }}
              />

              <div className="flex flex-col lg:flex-row">

                {/* ── LEFT: Photo Column ── */}
                <div className="relative lg:w-80 xl:w-96 shrink-0 h-72 lg:h-auto">

                  {/* Photo */}
                  <div className="absolute inset-0 lg:relative lg:w-full lg:h-full" style={{ minHeight: '320px' }}>
                    <Image
                      src={leader.photo}
                      alt={`${leader.name} — ${leader.designation}`}
                      fill
                      quality={98}
                      priority={index === 0}
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      style={{ objectPosition: 'center 15%' }}
                    />

                    {/* Subtle gradient only at very bottom to blend into card body */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: 'linear-gradient(to right, transparent 55%, rgba(0,0,0,0.35) 100%), linear-gradient(to bottom, transparent 65%, rgba(0,0,0,0.8) 100%)',
                      }}
                    />

                    {/* Mobile: bottom name overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 lg:hidden">
                      <span
                        className="inline-block px-3 py-1.5 rounded-full font-heading font-black text-[9px] uppercase tracking-[0.15em] mb-2"
                        style={{
                          background: `linear-gradient(135deg, ${leader.accentColor}cc, ${leader.accentColor})`,
                          color: '#0B1E16',
                        }}
                      >
                        {leader.badge}
                      </span>
                      <h3 className="font-heading font-black text-xl text-white leading-tight text-shadow-strong">
                        {leader.name}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* ── RIGHT: Content Column ── */}
                <div className="flex-1 p-7 sm:p-9 flex flex-col justify-between gap-6">

                  {/* Top: Name + Badge (desktop) */}
                  <div className="hidden lg:block">
                    <div className="flex items-center gap-3 mb-4">
                      <span
                        className="inline-block px-3.5 py-1.5 rounded-full font-heading font-black text-[9px] uppercase tracking-[0.15em]"
                        style={{
                          background: `linear-gradient(135deg, ${leader.accentColor}cc, ${leader.accentColor})`,
                          color: '#0B1E16',
                          boxShadow: `0 4px 16px ${leader.accentColor}55`,
                        }}
                      >
                        {leader.badge}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-white/25" />
                        <span className="font-label text-[10px] text-white/35 font-medium">{leader.tagline}</span>
                      </div>
                    </div>
                    <h3 className="font-heading font-black text-2xl sm:text-3xl text-white leading-tight tracking-tight">
                      {leader.name}
                    </h3>
                    <p className="font-label text-[11px] font-semibold mt-1.5 uppercase tracking-[0.12em]"
                      style={{ color: leader.accentColor }}>
                      {leader.designation}
                    </p>
                  </div>

                  {/* Bio */}
                  <p className="font-body text-sm text-white/60 leading-relaxed">
                    {leader.shortBio}
                  </p>

                  {/* Quote */}
                  <div
                    className="p-4 sm:p-5 rounded-2xl"
                    style={{
                      background: `${leader.accentColorDim}`,
                      border: `1px solid ${leader.accentColor}25`,
                      borderLeft: `3px solid ${leader.accentColor}cc`,
                    }}
                  >
                    <Quote className="w-4 h-4 mb-2 opacity-60" style={{ color: leader.accentColor }} />
                    <p className="font-body text-xs sm:text-sm text-white/75 italic leading-relaxed">
                      &ldquo;{leader.quote}&rdquo;
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {leader.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: leader.accentColor }} />
                        <span className="font-label text-[11px] text-white/65 leading-tight">{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-3 pt-5"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/919420272066?text=${encodeURIComponent(leader.whatsappMsg)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading font-black text-[10px] uppercase tracking-wider text-white transition-all hover:scale-105"
                        style={{ background: '#25D366', boxShadow: '0 4px 12px rgba(37,211,102,0.35)' }}
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href={`mailto:${leader.email}`}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading font-bold text-[10px] uppercase tracking-wider text-white/65 hover:text-white transition-all"
                        style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
                      >
                        <Mail className="w-3.5 h-3.5" style={{ color: leader.accentColor }} />
                        Email
                      </a>
                    </div>
                    <Link
                      href="/leadership"
                      className="flex items-center gap-1.5 font-heading font-black text-[10px] uppercase tracking-[0.12em] hover:text-white transition-colors group/lnk"
                      style={{ color: leader.accentColor }}
                    >
                      Full Profile
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/lnk:translate-x-0.5 group-hover/lnk:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="text-center">
          <Link
            href="/leadership"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-heading font-black text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background: 'linear-gradient(145deg, rgba(27,67,50,0.8), rgba(15,41,30,0.9))',
              border: '1px solid rgba(212,160,23,0.4)',
              color: 'rgba(212,160,23,0.9)',
              boxShadow: '0 0 20px rgba(212,160,23,0.12), 0 8px 32px rgba(0,0,0,0.3)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <UserCheck className="w-4 h-4" />
            Explore Complete Leadership Profiles
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
