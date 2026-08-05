'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { CustomerAuthModal } from '@/components/CustomerAuthModal';
import { CustomerDashboardModal } from '@/components/CustomerDashboardModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { BackToTop } from '@/components/BackToTop';
import { Briefcase, MapPin, Send, CheckCircle2, Award } from 'lucide-react';

export default function CareersPage() {
  const [form, setForm] = useState({ name: '', phone: '', role: 'Delivery Agent', exp: '', resumeNote: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Gavran Heritage Team,\n\nJob Application:\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Role Applied: ${form.role}\n• Experience: ${form.exp}\n• Note: ${form.resumeNote}`;
    window.open(`https://wa.me/919420272066?text=${encodeURIComponent(text)}`, '_blank');
    setSubmitted(true);
  };

  const vacancies = [
    { title: 'Cold-Chain Delivery Driver', loc: 'Nandurbar & Surrounding', type: 'Full-time', desc: 'Responsible for timely temperature-controlled doorstep deliveries and live GPS route execution.' },
    { title: 'Farm Operations Supervisor', loc: 'Dhadgaon, Nandurbar', type: 'Full-time', desc: 'Manage flock health, herbal feed schedules, biosecurity protocols, and Adivasi farmer coordination.' },
    { title: 'Sales & Hotel Partnership Executive', loc: 'Nashik / Dhule / Nandurbar', type: 'Full-time / Field', desc: 'Expand B2B wholesale partnerships with commercial hotels, restaurants, and retail meat stores.' },
    { title: 'Quality Assurance Inspector', loc: 'Dhadgaon Processing Hub', type: 'Full-time', desc: 'Oversee pre-dispatch quality checks, weight accuracy, and hygienic vacuum packaging.' },
  ];

  return (
    <main className="min-h-screen relative bg-brand-deep text-brand-ivory overflow-x-hidden pt-20">
      <Navbar />
      
      {/* Header */}
      <div className="py-12 bg-brand-forest text-white text-center">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-gold">Careers at Gavran Heritage</h1>
        <p className="font-body text-xs sm:text-sm text-neutral-200 mt-2 max-w-xl mx-auto">
          Join our growing team and build a sustainable indigenous enterprise empowering rural communities.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Open Vacancies */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="font-heading font-bold text-xs text-brand-gold uppercase tracking-wider block mb-2">OPEN POSITIONS</span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-brand-forest dark:text-white">Current Opportunities</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vacancies.map((v, i) => (
              <div key={i} className="p-6 rounded-3xl bg-white dark:bg-brand-dark border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold font-heading font-bold text-[10px] uppercase">{v.type}</span>
                  <span className="text-xs text-neutral-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {v.loc}</span>
                </div>
                <h3 className="font-heading font-extrabold text-lg text-brand-forest dark:text-white">{v.title}</h3>
                <p className="font-body text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <div className="max-w-2xl mx-auto bg-white dark:bg-brand-dark rounded-3xl p-8 border border-brand-gold/30 shadow-luxury space-y-6">
          <div>
            <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white">Apply Online Now</h3>
            <p className="font-body text-xs text-neutral-500 mt-1">Submit your details and connect directly with our hiring managers on WhatsApp.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Full Name *</label>
              <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Rahul Vasave"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
            </div>

            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Mobile / WhatsApp Number *</label>
              <input type="tel" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                placeholder="e.g. 9876543210"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
            </div>

            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Position Applied For</label>
              <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-neutral-900 dark:text-white">
                <option>Cold-Chain Delivery Driver</option>
                <option>Farm Operations Supervisor</option>
                <option>Sales & Hotel Partnership Executive</option>
                <option>Quality Assurance Inspector</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 uppercase mb-1">Experience / Additional Details</label>
              <textarea rows={3} value={form.resumeNote} onChange={e => setForm({ ...form, resumeNote: e.target.value })}
                placeholder="Briefly tell us about your experience and background..."
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-neutral-900 dark:text-white resize-none focus:outline-none focus:border-brand-gold" />
            </div>

            <button type="submit"
              className="w-full flex items-center justify-center gap-2 bg-brand-forest text-brand-gold py-4 rounded-xl font-heading font-extrabold text-xs uppercase shadow-luxury hover:bg-brand-dark transition-all">
              <Send className="w-4 h-4" />
              <span>Submit Application via WhatsApp</span>
            </button>
          </form>
        </div>

      </div>

      <Footer />

      {/* Global Interactive Components */}
      <CartDrawer />
      <CheckoutModal />
      <CustomerAuthModal />
      <CustomerDashboardModal />
      <WhatsAppFloat />
      <BackToTop />
    </main>
  );
}
