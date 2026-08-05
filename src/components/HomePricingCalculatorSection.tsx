'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';
import {
  Calculator,
  MessageCircle,
  CheckCircle2,
  Zap,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Sparkles,
  TrendingDown,
  ChevronRight,
  Info,
  Calendar,
  Layers,
  Check
} from 'lucide-react';

export const HomePricingCalculatorSection: React.FC = () => {
  const { language } = useLanguage();
  const { addToCart, setIsCheckoutOpen } = useCart();
  const isMr = language === 'mr';

  // Calculator State
  const [variety, setVariety] = useState<'live1kg' | 'live15kg' | 'live2kg' | 'eggs'>('live15kg');
  const [buyerSegment, setBuyerSegment] = useState<'household' | 'restaurant' | 'wholesale'>('household');
  const [quantityKg, setQuantityKg] = useState<number>(2);
  const [isPreOrderSlot, setIsPreOrderSlot] = useState<boolean>(true);
  const [customerLocation, setCustomerLocation] = useState<string>('Nandurbar');

  // Variety Configs
  const varietyConfig = {
    live1kg: {
      nameEn: 'Purebred Heritage Hen (Live 1.0 kg)',
      nameMr: 'अस्सल गावरान कोंबडी (जिवंत १.० किलो)',
      basePrice: 380,
      unitLabel: 'birds',
      image: '/images/gavran_hen.png',
    },
    live15kg: {
      nameEn: 'Purebred Heritage Hen (Live 1.5 kg)',
      nameMr: 'अस्सल गावरान कोंबडी (जिवंत १.५ किलो)',
      basePrice: 550,
      unitLabel: 'birds',
      image: '/images/gavran_hen.png',
    },
    live2kg: {
      nameEn: 'Purebred Heritage Hen (Live 2.0 kg)',
      nameMr: 'अस्सल गावरान कोंबडी (जिवंत २.० किलो)',
      basePrice: 720,
      unitLabel: 'birds',
      image: '/images/gavran_hen.png',
    },
    eggs: {
      nameEn: 'Organic Brown Country Eggs (12 Pack)',
      nameMr: 'ताजी सेंद्रिय गावरान अंडी (१२ पॅक)',
      basePrice: 180,
      unitLabel: 'packs',
      image: '/images/hero_farm.png',
    },
  };

  const currentVar = varietyConfig[variety];

  // Price Calculation Logic
  const rawTotal = currentVar.basePrice * quantityKg;

  // Segment Discount (Bulk Savings)
  let segmentDiscountPercent = 0;
  if (buyerSegment === 'restaurant' || (quantityKg >= 5 && quantityKg < 15)) {
    segmentDiscountPercent = 10;
  } else if (buyerSegment === 'wholesale' || quantityKg >= 15) {
    segmentDiscountPercent = 15;
  }

  // Pre-order extra discount (5% off for pre-ordering ahead)
  const preOrderDiscountPercent = isPreOrderSlot ? 5 : 0;
  const totalDiscountPercent = segmentDiscountPercent + preOrderDiscountPercent;

  const discountAmount = Math.round((rawTotal * totalDiscountPercent) / 100);
  const finalPrice = Math.max(0, rawTotal - discountAmount);
  const deliveryCharge = finalPrice >= 800 || buyerSegment !== 'household' ? 0 : 40;
  const grandTotal = finalPrice + deliveryCharge;

  // Format WhatsApp Pre-order Message
  const generateWhatsAppUrl = () => {
    const text = `Hi Gavran Heritage Poultry,\n\nI would like to place a Pre-Order based on the Transparent Pricing Calculator:\n\n• Variety: ${currentVar.nameEn}\n• Buyer Segment: ${buyerSegment.toUpperCase()}\n• Quantity: ${quantityKg} ${currentVar.unitLabel}\n• Pre-Order Slot: ${isPreOrderSlot ? 'Yes (Scheduled Slot - 5% OFF)' : 'Immediate Express'}\n• Delivery City: ${customerLocation}\n• Calculated Grand Total: ₹${grandTotal} (Saved ₹${discountAmount}!)\n\nPlease confirm booking & dispatch schedule.`;
    return `https://wa.me/919420272066?text=${encodeURIComponent(text)}`;
  };

  const handleBookPreOrderCart = () => {
    // Add custom product bundle to cart
    addToCart({
      id: `preorder-${variety}-${Date.now()}`,
      name: `Pre-Order: ${currentVar.nameEn} (${quantityKg} ${currentVar.unitLabel})`,
      nameMr: `प्री-ऑर्डर: ${currentVar.nameMr}`,
      category: variety === 'eggs' ? 'eggs' : 'live',
      price: finalPrice,
      originalPrice: rawTotal,
      weight: `${quantityKg} ${currentVar.unitLabel}`,
      description: `Pre-Order Batch Reserved for ${customerLocation}. Applied Discount: ${totalDiscountPercent}%.`,
      descriptionMr: `प्री-ऑर्डर खात्रीशीर डिलिव्हरी सूट.`,
      image: currentVar.image,
      badge: `${totalDiscountPercent}% PRE-ORDER SAVER`,
      stockStatus: 'in_stock',
      rating: 5.0,
      reviewsCount: 1,
      qualityInfo: '100% Pre-Order Direct Sourced • FSSAI Certified',
      deliveryTime: isPreOrderSlot ? 'Scheduled Pre-Order Slot' : 'Express 2 Hours',
      nutrition: { protein: '25g / 100g', fat: '3.5g / 100g', calories: '165 kcal' },
    });

    setIsCheckoutOpen(true);
  };

  return (
    <section id="transparent-pricing" className="relative z-20 py-20 max-w-[1440px] 2xl:max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12">
      {/* Background container styling matching theme */}
      <div
        className="rounded-3xl p-6 sm:p-10 gold-top-line transition-all overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, rgba(12, 18, 14, 0.92) 0%, rgba(5, 5, 5, 0.85) 100%)',
          backdropFilter: 'blur(48px)',
          WebkitBackdropFilter: 'blur(48px)',
          border: '1px solid rgba(212, 160, 23, 0.3)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs font-heading font-extrabold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5 fill-brand-gold animate-pulse" />
            {isMr ? 'पारदर्शक दर व प्री-ऑर्डर कॅल्क्युलेटर' : 'TRANSPARENT PRICING & PRE-ORDER'}
          </span>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight mt-2 leading-tight">
            {isMr ? (
              <>
                पारदर्शक <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-yellow-200 to-amber-400">दर रचना व प्री-ऑर्डर</span> बचत
              </>
            ) : (
              <>
                Fair Pricing Tiers & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-yellow-200 to-amber-400">Pre-Order Calculator</span>
              </>
            )}
          </h2>

          <p className="font-body text-xs sm:text-sm text-white/70 max-w-2xl mx-auto mt-3 leading-relaxed">
            {isMr
              ? 'कोणत्याही मध्यस्थांशिवाय थेट शेतातील वाजवी दर. तुमच्या लागणाऱ्या वजनानुसार थेट बजेट व प्री-ऑर्डर सूट आणा.'
              : 'Direct farm rates with 0% middleman markup. Calculate bulk savings or reserve your upcoming farm batch with extra pre-order discounts.'}
          </p>
        </div>

        {/* ── 3 Fair Pricing Tier Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Tier 1 */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between hover:border-brand-gold/40 transition-all">
            <div>
              <span className="text-[10px] font-heading font-extrabold text-brand-gold uppercase tracking-widest bg-brand-gold/10 px-2.5 py-1 rounded-md inline-block mb-3 border border-brand-gold/20">
                HOUSEHOLD / RETAIL TIER
              </span>
              <h3 className="font-heading font-extrabold text-lg text-white mb-2">
                Family Meal Batch
              </h3>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="font-heading font-black text-3xl text-brand-gold">₹420 - ₹450</span>
                <span className="text-xs text-white/50">/ kg</span>
              </div>
              <p className="font-body text-xs text-white/60 leading-relaxed mb-4">
                Ideal for regular family meals & weekend dinners. 100% native breed, zero chemical boosters.
              </p>
            </div>
            <ul className="text-[11px] text-white/70 space-y-2 border-t border-white/10 pt-3">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Live Digital Scale Weight Verification</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Free Express Doorstep Delivery (Orders ₹800+)</span>
              </li>
            </ul>
          </div>

          {/* Tier 2 (Featured) */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-brand-forest/90 to-brand-dark border-2 border-brand-gold relative flex flex-col justify-between shadow-gold-glow">
            <span className="absolute -top-3 right-4 bg-brand-gold text-brand-forest font-heading font-black text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
              MOST POPULAR (10% OFF)
            </span>
            <div>
              <span className="text-[10px] font-heading font-extrabold text-brand-gold uppercase tracking-widest block mb-3">
                HOTEL & RESTO COMMERCIAL PACK
              </span>
              <h3 className="font-heading font-extrabold text-lg text-white mb-2">
                Culinary & Restaurant Batch
              </h3>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="font-heading font-black text-3xl text-brand-gold">₹380 - ₹410</span>
                <span className="text-xs text-white/60">/ kg</span>
              </div>
              <p className="font-body text-xs text-white/70 leading-relaxed mb-4">
                Tailored for hotels, dhabas & caterers (5kg - 15kg orders). Uniform weight grading with tax invoice.
              </p>
            </div>
            <ul className="text-[11px] text-white/80 space-y-2 border-t border-white/20 pt-3">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                <span>10% Commercial Bulk Discount Applied</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                <span>Cold-Chain Vacuum Sealed Packaging</span>
              </li>
            </ul>
          </div>

          {/* Tier 3 */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between hover:border-brand-gold/40 transition-all">
            <div>
              <span className="text-[10px] font-heading font-extrabold text-brand-mint uppercase tracking-widest bg-brand-mint/10 px-2.5 py-1 rounded-md inline-block mb-3 border border-brand-mint/20">
                WHOLESALE FLEET (15% OFF)
              </span>
              <h3 className="font-heading font-extrabold text-lg text-white mb-2">
                Bulk Wholesale Supply Fleet
              </h3>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="font-heading font-black text-3xl text-brand-gold">₹350 - ₹380</span>
                <span className="text-xs text-white/50">/ kg</span>
              </div>
              <p className="font-body text-xs text-white/60 leading-relaxed mb-4">
                For major wholesale buyers, festival caterers & 20+ bird batches. Ventilated transport vehicle route.
              </p>
            </div>
            <ul className="text-[11px] text-white/70 space-y-2 border-t border-white/10 pt-3">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>15% Maximum Wholesale Discount</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Priority Early Morning Route Delivery</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Interactive Pre-Order Calculator Tool ── */}
        <div className="bg-black/60 rounded-3xl p-6 sm:p-8 border border-white/15 shadow-luxury">
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-brand-gold/20 text-brand-gold border border-brand-gold/30">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-lg text-white">
                  Interactive Pre-Order & Cost Estimator
                </h3>
                <p className="text-xs text-white/50">
                  Select your variety, batch size & pre-order preferences to see live cost calculation & discounts.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Calculator Inputs */}
            <div className="lg:col-span-7 space-y-6 text-xs">
              {/* Variety Selector */}
              <div>
                <label className="block font-heading font-extrabold text-white/90 uppercase tracking-wider mb-2">
                  1. Select Native Variety
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(Object.keys(varietyConfig) as Array<keyof typeof varietyConfig>).map((key) => {
                    const cfg = varietyConfig[key];
                    const isSelected = variety === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setVariety(key)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-brand-forest border-brand-gold text-white font-extrabold shadow-md'
                            : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                        }`}
                      >
                        <div className="font-bold truncate">{isMr ? cfg.nameMr : cfg.nameEn}</div>
                        <div className="text-[10px] text-brand-gold font-extrabold mt-1">₹{cfg.basePrice} / {cfg.unitLabel}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Segment & Quantity Slider */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-heading font-extrabold text-white/90 uppercase tracking-wider mb-2">
                    2. Buyer Category
                  </label>
                  <select
                    value={buyerSegment}
                    onChange={(e) => setBuyerSegment(e.target.value as any)}
                    className="w-full px-3.5 py-3 rounded-xl bg-white/10 border border-white/15 text-white font-bold focus:outline-none focus:border-brand-gold"
                  >
                    <option value="household">Household / Retail (1 - 4 kg)</option>
                    <option value="restaurant">Hotel / Restaurant (5 - 14 kg) [10% OFF]</option>
                    <option value="wholesale">Wholesale Commercial (15+ kg) [15% OFF]</option>
                  </select>
                </div>

                <div>
                  <label className="block font-heading font-extrabold text-white/90 uppercase tracking-wider mb-2">
                    3. Delivery City / Region
                  </label>
                  <input
                    type="text"
                    value={customerLocation}
                    onChange={(e) => setCustomerLocation(e.target.value)}
                    placeholder="e.g. Nandurbar, Dhadgaon, Taloda"
                    className="w-full px-3.5 py-3 rounded-xl bg-white/10 border border-white/15 text-white font-bold focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </div>

              {/* Slider for Quantity */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between font-heading font-extrabold text-white">
                  <span>4. Quantity Required:</span>
                  <span className="text-brand-gold text-base">
                    {quantityKg} {currentVar.unitLabel}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="1"
                  value={quantityKg}
                  onChange={(e) => setQuantityKg(Number(e.target.value))}
                  className="w-full accent-brand-gold cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/40 font-mono">
                  <span>1 {currentVar.unitLabel} (Min)</span>
                  <span>20 {currentVar.unitLabel} (Bulk)</span>
                  <span>40 {currentVar.unitLabel}+ (Fleet)</span>
                </div>
              </div>

              {/* Pre-Order Slot Bonus Toggle */}
              <div className="p-4 rounded-2xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-between cursor-pointer"
                onClick={() => setIsPreOrderSlot(!isPreOrderSlot)}>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-brand-gold shrink-0" />
                  <div>
                    <div className="font-heading font-extrabold text-white text-xs">
                      Schedule Pre-Order Batch (Save Extra 5%)
                    </div>
                    <div className="text-[10px] text-white/60">
                      Reserve delivery 3-7 days in advance for fresh farm batch harvesting.
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isPreOrderSlot}
                  onChange={() => {}}
                  className="w-5 h-5 rounded border-brand-gold text-brand-gold focus:ring-0 cursor-pointer"
                />
              </div>
            </div>

            {/* Right Column: Live Dynamic Cost Card */}
            <div className="lg:col-span-5">
              <div className="h-full rounded-2xl bg-gradient-to-b from-brand-forest to-black p-6 border border-brand-gold/40 flex flex-col justify-between shadow-gold-glow space-y-6">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                    <span className="text-xs font-heading font-extrabold text-brand-gold uppercase tracking-widest">
                      CALCULATED PRE-ORDER COST
                    </span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                      FAIR-TRADE VERIFIED
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs text-white/80">
                    <div className="flex justify-between">
                      <span>Selected Variety:</span>
                      <span className="font-bold text-white text-right">{currentVar.nameEn}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Base Rate:</span>
                      <span>₹{currentVar.basePrice} / {currentVar.unitLabel}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Base Total ({quantityKg} {currentVar.unitLabel}):</span>
                      <span>₹{rawTotal}</span>
                    </div>

                    {totalDiscountPercent > 0 && (
                      <div className="flex justify-between text-emerald-400 font-bold">
                        <span>Total Discounts ({totalDiscountPercent}% OFF):</span>
                        <span>- ₹{discountAmount}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Estimated Delivery:</span>
                      <span className="text-emerald-400 font-bold">{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
                    </div>
                  </div>

                  {/* Grand Total */}
                  <div className="my-6 p-4 rounded-xl bg-black/60 border border-brand-gold/30 text-center">
                    <span className="text-[10px] text-white/50 uppercase font-extrabold tracking-widest block">
                      FINAL ESTIMATED PRE-ORDER AMOUNT
                    </span>
                    <span className="font-heading font-black text-4xl text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-yellow-200 to-amber-400 block mt-1">
                      ₹{grandTotal}
                    </span>
                    {discountAmount > 0 && (
                      <span className="inline-block mt-1 text-[11px] text-emerald-400 font-extrabold bg-emerald-950/80 px-3 py-0.5 rounded-full border border-emerald-500/30">
                        🎉 Total Savings: ₹{discountAmount}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={handleBookPreOrderCart}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-gold via-yellow-400 to-amber-500 text-brand-forest py-3.5 rounded-xl font-heading font-black text-xs uppercase shadow-gold-glow hover:scale-[1.02] transition-all"
                  >
                    <ShoppingBag className="w-4 h-4 fill-brand-forest" />
                    <span>Book Pre-Order Batch to Cart</span>
                  </button>

                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-heading font-extrabold text-xs uppercase hover:bg-[#20ba59] transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Instant WhatsApp Pre-Order</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Highlights */}
        <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs text-white/60">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-gold" />
            <span>0% Hidden Fees & Direct Farmer Upliftment</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Truck className="w-4 h-4 text-brand-gold" />
            <span>Express Temperature Controlled Transport</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-gold" />
            <span>Digital Weight Scale Guarantee on Spot</span>
          </div>
        </div>
      </div>
    </section>
  );
};
