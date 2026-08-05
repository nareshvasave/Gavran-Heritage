'use client';

import React, { useState, useEffect } from 'react';
import { getCompanyProfile, CompanyProfile } from '@/data/companyProfile';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  Share2,
  MessageCircle,
  Building,
  CheckCircle2,
} from 'lucide-react';

export const HomeFarmLocationSection: React.FC = () => {
  const [profile, setProfile] = useState<CompanyProfile>(getCompanyProfile());

  useEffect(() => {
    setProfile(getCompanyProfile());
  }, []);

  const handleShareLocation = () => {
    if (navigator.share) {
      navigator.share({
        title: profile.businessName,
        text: `Gavran Heritage Poultry Farm: ${profile.address.fullAddress}`,
        url: profile.googleMapsDirectionsUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(profile.address.fullAddress);
      alert('Farm address copied!');
    }
  };

  const contactItems = [
    {
      icon: <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />,
      label: 'Farm Headquarters',
      value: profile.address.fullAddress,
      isBlock: true,
    },
    {
      icon: <Phone className="w-4 h-4 text-brand-mintLight shrink-0" />,
      label: 'Contact Number',
      value: profile.mobileNumber,
      href: `tel:${profile.mobileNumber.replace(/\s+/g, '')}`,
    },
    {
      icon: <Mail className="w-4 h-4 text-brand-gold shrink-0" />,
      label: 'Email Address',
      value: profile.emailAddress,
      href: `mailto:${profile.emailAddress}`,
    },
    {
      icon: <Clock className="w-4 h-4 text-brand-mintLight shrink-0" />,
      label: 'Working Hours',
      value: profile.workingHours,
    },
  ];

  return (
    <section className="py-20 relative bg-transparent z-10">
      <div className="max-w-[1440px] 2xl:max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12 space-y-12">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="section-chip inline-flex mb-5">
            <MapPin className="w-3 h-3" />
            FARM LOCATION & HEADQUARTERS
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight text-shadow-strong">
            Our Registered Farm<br />
            <span className="text-gold-gradient" style={{ WebkitTextFillColor: 'transparent' }}>Address & Location</span>
          </h2>
          <p className="font-body text-sm text-white/55 mt-4 leading-relaxed"
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
            Located in the serene hills of Dhadgaon, Nandurbar, Maharashtra. Navigate directly using the live Google Maps embed.
          </p>
        </div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start gold-top-line"
          style={{
            background: 'linear-gradient(145deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
            backdropFilter: 'blur(48px)',
            WebkitBackdropFilter: 'blur(48px)',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >

          {/* Left: Address Details */}
          <div className="lg:col-span-5 space-y-6">

            {/* Address Card */}
            <div
              className="p-6 rounded-2xl space-y-4"
              style={{
                background: 'linear-gradient(145deg, rgba(27,67,50,0.6) 0%, rgba(15,41,30,0.8) 100%)',
                border: '1px solid rgba(212,160,23,0.25)',
              }}
            >
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-brand-gold" />
                <span className="font-heading font-black text-[10px] uppercase tracking-[0.15em] text-brand-goldLight">
                  Registered Business & Farm Address
                </span>
              </div>

              <h3 className="font-heading font-black text-lg text-white leading-tight">
                {profile.businessName}
              </h3>

              <div
                className="space-y-4 pt-4"
                style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
              >
                {contactItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-0.5">{item.icon}</div>
                    <div>
                      <span className="block font-heading font-black text-[9px] uppercase tracking-[0.12em] text-white/40 mb-0.5">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a href={item.href}
                          className="font-body text-[12px] text-white/80 hover:text-brand-goldLight transition-colors font-medium">
                          {item.value}
                        </a>
                      ) : (
                        <span className="font-body text-[12px] text-white/80 leading-relaxed block">
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={profile.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-heading font-black text-[10px] uppercase tracking-[0.1em] text-brand-charcoal transition-all hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #D4A017, #F3C649)',
                  boxShadow: '0 4px 20px rgba(212,160,23,0.4)',
                }}
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href={`https://wa.me/${profile.whatsappNumber}?text=Hi%20Gavran%20Heritage,%20I%20want%20to%20plan%20a%20farm%20visit%20to%20Dhadgaon.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-heading font-black text-[10px] uppercase tracking-[0.1em] text-white transition-all hover:scale-[1.03]"
                style={{ background: '#25D366', boxShadow: '0 4px 16px rgba(37,211,102,0.35)' }}
              >
                <MessageCircle className="w-4 h-4" />
                Book Farm Visit
              </a>
            </div>
          </div>

          {/* Right: Interactive Map */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] font-heading font-bold text-white/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Live Location — Panbari, Dhadgaon, Nandurbar
              </div>
              <button
                onClick={handleShareLocation}
                className="flex items-center gap-1.5 text-[10px] font-heading font-black uppercase tracking-wider text-brand-goldLight hover:text-white transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share Location
              </button>
            </div>

            {/* Map */}
            <div className="map-glass-frame h-[360px] relative group">
              <iframe
                src={profile.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                title="Gavran Heritage Poultry Farm Address Google Maps Location"
              />
              {/* Map glass overlay on top edge for seamless transition */}
              <div className="absolute top-0 left-0 right-0 h-8 pointer-events-none"
                style={{
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.2), transparent)',
                }}
              />
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
