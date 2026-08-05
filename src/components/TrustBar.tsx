'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion } from 'framer-motion';
import { Truck, MapPin, Feather, Sparkles } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].trust;

  const metrics = [
    {
      icon: <Truck className="w-6 h-6" style={{ color: '#D4A017' }} />,
      number: t.stat1Number,
      label: t.stat1Label,
      desc: t.stat1Desc,
      accent: 'gold',
    },
    {
      icon: <MapPin className="w-6 h-6" style={{ color: '#52B788' }} />,
      number: t.stat2Number,
      label: t.stat2Label,
      desc: t.stat2Desc,
      accent: 'emerald',
    },
    {
      icon: <Feather className="w-6 h-6" style={{ color: '#D4A017' }} />,
      number: t.stat3Number,
      label: t.stat3Label,
      desc: t.stat3Desc,
      accent: 'gold',
    },
    {
      icon: <Sparkles className="w-6 h-6" style={{ color: '#52B788' }} />,
      number: t.stat4Number,
      label: t.stat4Label,
      desc: t.stat4Desc,
      accent: 'emerald',
    },
  ];

  return (
    <section id="trust" className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        className="rounded-3xl p-6 sm:p-10 gold-top-line"
        style={{
          background: 'linear-gradient(145deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.5) 100%)',
          backdropFilter: 'blur(48px)',
          WebkitBackdropFilter: 'blur(48px)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
        }}
      >
        {/* Header */}
        <div className="text-center mb-10">
          <span className="section-chip mb-4 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
            WHY GAVRAN HERITAGE
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-4xl text-white tracking-tight mt-3">
            {t.title}
          </h2>
          <p className="font-body text-sm text-white/55 max-w-2xl mx-auto mt-3 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Metric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-6 rounded-2xl cursor-default transition-all duration-350 hover:-translate-y-1.5"
              style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0.3) 100%)',
                border: '1px solid rgba(255,255,255,0.09)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
              }}
            >
              {/* Hover border glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none"
                style={{
                  border: `1px solid ${item.accent === 'gold' ? 'rgba(212,160,23,0.5)' : 'rgba(82,183,136,0.5)'}`,
                  boxShadow: `inset 0 0 20px ${item.accent === 'gold' ? 'rgba(212,160,23,0.06)' : 'rgba(82,183,136,0.06)'}`,
                }}
              />

              <div className="flex items-start justify-between mb-4">
                {/* Icon */}
                <div
                  className="p-3 rounded-xl transition-all duration-350"
                  style={{
                    background: item.accent === 'gold' ? 'rgba(212,160,23,0.12)' : 'rgba(82,183,136,0.12)',
                    border: `1px solid ${item.accent === 'gold' ? 'rgba(212,160,23,0.2)' : 'rgba(82,183,136,0.2)'}`,
                  }}
                >
                  {item.icon}
                </div>

                {/* Number */}
                <span
                  className="font-heading font-black text-3xl sm:text-4xl leading-none"
                  style={{
                    background: item.accent === 'gold'
                      ? 'linear-gradient(135deg, #D4A017 0%, #F3C649 100%)'
                      : 'linear-gradient(135deg, #52B788 0%, #74C69D 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 0 10px rgba(212,160,23,0.3))',
                  }}
                >
                  {item.number}
                </span>
              </div>

              <h3 className="font-heading font-bold text-sm text-white group-hover:text-brand-goldLight transition-colors duration-300">
                {item.label}
              </h3>
              <p className="font-body text-[11px] text-white/45 mt-1.5 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
