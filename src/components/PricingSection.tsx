'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/data/translations';
import { motion } from 'framer-motion';
import { Calculator, MessageCircle, Info, Calendar, MapPin, User, Phone, CheckCircle2 } from 'lucide-react';

export const PricingSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].pricing;

  // Form State for Pre-Order Estimator
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: 'Dhadgaon',
    buyerType: 'Household',
    birdsCount: '2',
    weightKg: '2.5',
    seasonRate: 400, // base rate per kg
    deliveryDay: 'Wednesday',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Estimate Calculation logic
  const weight = parseFloat(formData.weightKg) || 2.5;
  const minEstimatedPrice = Math.round(weight * 380);
  const maxEstimatedPrice = Math.round(weight * 460);

  const generateWhatsAppUrl = () => {
    const text = `Hi Naru (Gavran Heritage Poultry),\n\nI would like to place a Pre-Order:\n• Name: ${formData.name || 'Not provided'}\n• Phone: ${formData.phone || 'Not provided'}\n• Location: ${formData.location}\n• Category: ${formData.buyerType}\n• Birds/Weight: ${formData.birdsCount} Birds (~${formData.weightKg} kg)\n• Preferred Day: ${formData.deliveryDay}\n• Estimated Total: ₹${minEstimatedPrice} - ₹${maxEstimatedPrice}\n\nPlease confirm availability and batch timing.`;
    return `https://wa.me/919420272066?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="pricing" className="py-24 relative bg-brand-ivory dark:bg-brand-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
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

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Tier 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-brand-dark rounded-3xl p-8 border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury hover:border-brand-gold transition-all"
          >
            <span className="font-heading font-bold text-xs text-brand-forest dark:text-brand-mint uppercase tracking-wider block mb-2">
              OFF-SEASON / REGULAR
            </span>
            <h3 className="font-heading font-extrabold text-xl text-neutral-900 dark:text-white mb-4">
              {t.tier1Title}
            </h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-heading font-black text-4xl text-brand-forest dark:text-brand-gold">
                {t.tier1Price}
              </span>
              <span className="font-body text-xs text-neutral-500">{t.tier1Unit}</span>
            </div>
            <p className="font-body text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
              Standard weekday rates for regular household and retail orders during off-peak periods.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-mint">
              <CheckCircle2 className="w-4 h-4" /> Live weight verified on delivery scale
            </div>
          </motion.div>

          {/* Tier 2 (Featured) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-brand-forest text-white rounded-3xl p-8 border-2 border-brand-gold shadow-luxury-hover relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 bg-brand-gold text-brand-forest font-heading font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">
              MOST POPULAR
            </div>
            <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-wider block mb-2">
              WEEKEND & HIGH DEMAND
            </span>
            <h3 className="font-heading font-extrabold text-xl text-white mb-4">
              {t.tier2Title}
            </h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-heading font-black text-4xl text-brand-gold">
                {t.tier2Price}
              </span>
              <span className="font-body text-xs text-neutral-300">{t.tier2Unit}</span>
            </div>
            <p className="font-body text-xs text-neutral-200 leading-relaxed mb-6">
              Saturday & Sunday deliveries, hotel kitchen peak batches, and high-demand weekend slots.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold">
              <CheckCircle2 className="w-4 h-4" /> Guaranteed delivery window
            </div>
          </motion.div>

          {/* Tier 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-brand-dark rounded-3xl p-8 border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury hover:border-brand-gold transition-all"
          >
            <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-wider block mb-2">
              FESTIVAL & MONSOON
            </span>
            <h3 className="font-heading font-extrabold text-xl text-neutral-900 dark:text-white mb-4">
              {t.tier3Title}
            </h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-heading font-black text-4xl text-brand-forest dark:text-brand-gold">
                {t.tier3Price}
              </span>
              <span className="font-body text-xs text-neutral-500">{t.tier3Unit}</span>
            </div>
            <p className="font-body text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
              Special rates during major Maharashtrian festivals (Gatari, Diwali, Holi) and peak monsoon transport.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-mint">
              <CheckCircle2 className="w-4 h-4" /> Advance booking de-risk
            </div>
          </motion.div>

        </div>

        {/* Interactive Pre-Order WhatsApp Form */}
        <div className="bg-white dark:bg-brand-dark rounded-3xl p-8 sm:p-12 border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-neutral-200 dark:border-neutral-800">
            <div className="p-3 rounded-2xl bg-brand-forest text-brand-gold">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white">
                {t.calcTitle}
              </h3>
              <p className="font-body text-xs text-neutral-500">
                Select your parameters below to generate an instant estimate & send your pre-order to WhatsApp.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            
            {/* Name */}
            <div>
              <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                {t.nameLabel}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-400 absolute left-3 top-3.5" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Ramesh Patel"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-sm focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                {t.phoneLabel}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-3.5" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. 9876543210"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-sm focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                {t.locationLabel}
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-neutral-400 absolute left-3 top-3.5" />
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-sm focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white"
                >
                  <option value="Dhadgaon Hub">Dhadgaon Hub</option>
                  <option value="Nandurbar Town">Nandurbar Town</option>
                  <option value="Shahada">Shahada</option>
                  <option value="Taloda">Taloda</option>
                  <option value="Akkalkuwa">Akkalkuwa</option>
                  <option value="Other Village">Other Village in Nandurbar</option>
                </select>
              </div>
            </div>

            {/* Buyer Type */}
            <div>
              <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                {t.buyerTypeLabel}
              </label>
              <select
                name="buyerType"
                value={formData.buyerType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-sm focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white"
              >
                <option value="Household">Household Family</option>
                <option value="Retail Shop">Retail Poultry Outlet</option>
                <option value="Hotel/Restaurant">Hotel / Restaurant Kitchen</option>
                <option value="Wholesale Caterer">Wholesale / Caterer</option>
                <option value="Haat Vendor">Weekly Haat Vendor</option>
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                Estimated Total Weight (KG)
              </label>
              <input
                type="number"
                name="weightKg"
                step="0.5"
                min="1"
                max="200"
                value={formData.weightKg}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-sm focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white"
              />
            </div>

            {/* Delivery Day */}
            <div>
              <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-2">
                {t.preferredDayLabel}
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-neutral-400 absolute left-3 top-3.5" />
                <select
                  name="deliveryDay"
                  value={formData.deliveryDay}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-sm focus:outline-none focus:border-brand-gold text-neutral-900 dark:text-white"
                >
                  <option value="Wednesday Batch">Wednesday (Dhadgaon Hub)</option>
                  <option value="Saturday Batch">Saturday (Weekend Deliveries)</option>
                  <option value="Sunday Haat">Sunday (Dhadgaon Haat Day)</option>
                </select>
              </div>
            </div>

          </div>

          {/* Estimate Display & WhatsApp CTA */}
          <div className="bg-brand-forest/5 dark:bg-white/5 rounded-2xl p-6 border border-brand-forest/10 dark:border-brand-mint/20 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-wider block">
                {t.calcEstimate}
              </span>
              <div className="font-heading font-black text-3xl sm:text-4xl text-brand-forest dark:text-brand-gold mt-1">
                ₹{minEstimatedPrice} - ₹{maxEstimatedPrice}
              </div>
              <span className="font-body text-[11px] text-neutral-500 block mt-1">
                * Final pricing verified on physical scale at handover. Cash-on-delivery or UPI settlement.
              </span>
            </div>

            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-brand-forest via-[#1E563B] to-[#25D366] text-white px-8 py-4 rounded-xl font-heading font-extrabold text-sm uppercase tracking-wider shadow-gold-glow hover:scale-105 transition-all"
            >
              <MessageCircle className="w-5 h-5 text-brand-gold" />
              <span>{t.calcCta}</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
