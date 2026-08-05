'use client';

import React, { useEffect, useState } from 'react';
import { getCompanyProfile, CompanyProfile } from '@/data/companyProfile';
import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Send, 
  Clock, 
  Navigation, 
  QrCode, 
  Share2, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [profile, setProfile] = useState<CompanyProfile>(getCompanyProfile());

  useEffect(() => {
    setProfile(getCompanyProfile());
  }, []);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi ${profile.founders[0].name} (${profile.businessName}),\n\nInquiry from Website Contact Form:\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Message: ${form.message}`;
    window.open(`https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleShareLocation = () => {
    if (navigator.share) {
      navigator.share({
        title: profile.businessName,
        text: `Gavran Heritage Poultry Business Address: ${profile.address.fullAddress}`,
        url: profile.googleMapsDirectionsUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(profile.address.fullAddress);
      alert('Address copied to clipboard!');
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-brand-ivory dark:bg-brand-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="font-heading font-extrabold text-xs tracking-widest text-brand-gold uppercase px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block mb-3">
            CONTACT HUB
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-forest dark:text-white tracking-tight leading-tight">
            Connect With {profile.businessName}
          </h2>
          <p className="font-body text-base text-neutral-600 dark:text-neutral-300 mt-4">
            We are here to assist with retail orders, wholesale inquiries, hotel partnerships, and general support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Cards Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="bg-brand-forest text-white rounded-3xl p-8 border border-brand-gold/30 shadow-luxury space-y-6">
              <h3 className="font-heading font-bold text-2xl text-white pb-4 border-b border-white/20">
                Official Business Details
              </h3>

              <div className="space-y-5">
                
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/10 text-brand-gold shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-wider block">
                      Click to Call / Mobile
                    </span>
                    <a
                      href={`tel:${profile.mobileNumber.replace(/\s+/g, '')}`}
                      className="font-body text-base text-white font-bold hover:text-brand-gold transition-colors block mt-0.5"
                    >
                      {profile.mobileNumber}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/10 text-brand-mint shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-heading font-bold text-xs text-brand-mint uppercase tracking-wider block">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${profile.emailAddress}`}
                      className="font-body text-sm text-white font-semibold hover:text-brand-gold transition-colors block mt-0.5"
                    >
                      {profile.emailAddress}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/10 text-brand-gold shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-wider block">
                      Registered Business Address
                    </span>
                    <p className="font-body text-xs text-neutral-200 leading-relaxed mt-0.5">
                      {profile.address.fullAddress}
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4 pt-4 border-t border-white/20">
                  <div className="p-3 rounded-2xl bg-white/10 text-brand-mint shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-heading font-bold text-xs text-brand-mint uppercase tracking-wider block">
                      Working Hours
                    </span>
                    <p className="font-body text-xs text-neutral-200 mt-0.5">
                      {profile.workingHours}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Actions & WhatsApp QR */}
            <div className="p-6 rounded-3xl bg-white dark:bg-brand-dark border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury space-y-4">
              <div className="flex items-center gap-3">
                <QrCode className="w-5 h-5 text-brand-gold" />
                <span className="font-heading font-bold text-sm text-brand-forest dark:text-white uppercase tracking-wider">
                  Instant WhatsApp Connect
                </span>
              </div>

              <a
                href={`https://wa.me/${profile.whatsappNumber}?text=Hi%20Gavran%20Heritage%20Poultry,%20I%20am%20contacting%20you%20from%20the%20website.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white p-4 rounded-2xl font-heading font-extrabold text-sm uppercase tracking-wider shadow-gold-glow hover:scale-[1.02] transition-all"
              >
                <MessageCircle className="w-5 h-5 text-white" />
                <span>Chat Immediately on WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Quick Contact Form Column */}
          <div className="lg:col-span-7 bg-white dark:bg-brand-dark rounded-3xl p-8 sm:p-12 border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury space-y-6">
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white">
                Send Us a Quick Message
              </h3>
              <p className="font-body text-xs text-neutral-500 mt-1">
                Fill in your details to directly send a formatted inquiry to our executive management.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Vikram Vasave"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-sm focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. 9876543210"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-sm focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                  Message / Order Requirements *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what products you need, quantity, delivery location..."
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-sm focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-brand-forest hover:bg-brand-dark text-brand-gold border border-brand-gold/40 py-4 rounded-xl font-heading font-extrabold text-sm uppercase tracking-wider shadow-luxury transition-all hover:scale-[1.02]"
              >
                <Send className="w-5 h-5" />
                <span>Send WhatsApp Inquiry</span>
              </button>
            </form>
          </div>

        </div>

        {/* Interactive Google Map Section */}
        <div className="bg-white dark:bg-brand-dark rounded-3xl p-6 sm:p-8 border border-brand-gold/30 shadow-luxury space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-brand-gold font-heading font-bold text-xs uppercase tracking-wider mb-1">
                <MapPin className="w-4 h-4" /> Google Maps Location
              </div>
              <h3 className="font-heading font-extrabold text-xl text-brand-forest dark:text-white">
                Panbari (Utarpada), Post Talai, Taluka Dhadgaon, District Nandurbar
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={profile.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-forest text-brand-gold text-xs font-bold border border-brand-gold/30 hover:bg-brand-dark transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={profile.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neutral-100 dark:bg-white/10 text-neutral-800 dark:text-white text-xs font-bold hover:border-brand-gold transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>

              <button
                onClick={handleShareLocation}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neutral-100 dark:bg-white/10 text-neutral-800 dark:text-white text-xs font-bold hover:border-brand-gold transition-all"
              >
                <Share2 className="w-4 h-4 text-brand-gold" />
                <span>Share Location</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden h-96 border border-neutral-200 dark:border-neutral-800 shadow-inner">
            <iframe
              src={profile.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              title="Gavran Heritage Poultry Google Maps Location"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
