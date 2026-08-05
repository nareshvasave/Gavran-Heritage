'use client';

import React, { useState } from 'react';
import { usePortal } from '@/context/PortalContext';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { X, Users, Send, CheckCircle2 } from 'lucide-react';

export const PartnerRegistrationModal: React.FC = () => {
  const { isPartnerRegistrationOpen, setIsPartnerRegistrationOpen } = usePortal();
  const { language } = useLanguage();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    programType: "Women's Self Help Group (SHG)",
    location: '',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isPartnerRegistrationOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Gavran Heritage Poultry,\n\nI would like to apply for the Community Partner Program:\n• Full Name: ${form.name}\n• Phone: ${form.phone}\n• Program: ${form.programType}\n• Location: ${form.location}\n• Additional Info: ${form.details}`;
    window.open(`https://wa.me/919420272066?text=${encodeURIComponent(text)}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative max-w-xl w-full bg-white dark:bg-brand-dark rounded-3xl p-6 sm:p-8 border border-brand-gold/30 shadow-luxury max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={() => { setIsPartnerRegistrationOpen(false); setSubmitted(false); }}
          className="absolute top-4 right-4 p-2 rounded-full text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="p-3 rounded-2xl bg-brand-forest text-brand-gold">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white">
                  Join Community Partner Program
                </h3>
                <span className="font-body text-xs text-neutral-500">
                  Empowering rural entrepreneurship & direct trade partnerships.
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">
                  Full Name / Group Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Sunita Vasave (Jeevandeep SHG)"
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">
                  Mobile / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. 9876543210"
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">
                  Select Program Track
                </label>
                <select
                  value={form.programType}
                  onChange={(e) => setForm({ ...form, programType: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-neutral-900 dark:text-white"
                >
                  <option value="Women's Self Help Group (SHG)">Women&apos;s Self Help Group (SHG)</option>
                  <option value="Village Ambassador Program">Village Ambassador Program</option>
                  <option value="Retail Meat Shop Partner">Retail Meat Shop Partner</option>
                  <option value="Partner Farmer Registration">Partner Farmer Registration</option>
                  <option value="Youth Logistics Entrepreneur">Youth Logistics Entrepreneur</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">
                  Location / Village / Town
                </label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Your Village / District"
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1">
                  Tell Us About Your Experience / Goals
                </label>
                <textarea
                  rows={3}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder="Share details about your group size, shop, or experience..."
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-neutral-900 dark:text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-brand-forest text-brand-gold py-3.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Submit Partner Application</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
            <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white">
              Application Submitted!
            </h3>
            <p className="font-body text-xs text-neutral-600 dark:text-neutral-300">
              Our community partnership team has received your registration details. We will contact you on WhatsApp shortly.
            </p>
            <button
              onClick={() => { setIsPartnerRegistrationOpen(false); setSubmitted(false); }}
              className="bg-brand-forest text-white px-6 py-3 rounded-xl font-heading font-bold text-xs uppercase"
            >
              Close
            </button>
          </div>
        )}

      </motion.div>
    </div>
  );
};
