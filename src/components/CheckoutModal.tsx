'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { createOrderInFirestore, DeliveryAddress } from '@/lib/client/firebaseOrders';
import { buildBusinessWhatsAppMessage, OrderMessageData } from '@/lib/client/whatsappMessages';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, ChevronRight, ChevronLeft, CheckCircle2, CreditCard, QrCode, Building, Banknote,
  MapPin, Navigation, Phone, User, Home, ShieldCheck, Package, Clock,
  MessageCircle, AlertCircle, Loader2
} from 'lucide-react';

type Step = 'address' | 'location' | 'review' | 'payment' | 'success';
type PaymentMethod = 'UPI' | 'Card' | 'NetBanking' | 'COD';
type CustomerType = 'Retail' | 'Wholesale' | 'Restaurant' | 'Hotel' | 'Distributor';

const STEPS: Step[] = ['address', 'location', 'review', 'payment', 'success'];
const STEP_LABELS: Record<Step, string> = {
  address: 'Address',
  location: 'Location',
  review: 'Review',
  payment: 'Payment',
  success: 'Confirm',
};

export const CheckoutModal: React.FC = () => {
  const { isCheckoutOpen, setIsCheckoutOpen, cart, totalPrice, clearCart, deliverySlot } = useCart();
  const { customer } = useAuth();
  const { language } = useLanguage();

  const [step, setStep] = useState<Step>('address');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsLocation, setGpsLocation] = useState<any | null>(null);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const [customerName, setCustomerName] = useState(customer?.name || '');
  const [customerPhone, setCustomerPhone] = useState(customer?.phone || '');

  const [address, setAddress] = useState({
    houseNo: '',
    landmark: '',
    area: '',
    city: 'Nandurbar',
    district: 'Nandurbar',
    state: 'Maharashtra',
    pinCode: '425414',
    deliveryInstructions: '',
  });
  const [customerType, setCustomerType] = useState<CustomerType>('Retail');
  const [preferredDate, setPreferredDate] = useState(new Date().toISOString().split('T')[0]);
  const [preferredTime, setPreferredTime] = useState(deliverySlot || 'Morning Slot (7:00 AM - 10:00 AM)');
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);

  if (!isCheckoutOpen) return null;

  const subtotal = totalPrice;
  const discount = 0;
  const deliveryCharge = subtotal >= 500 ? 0 : 50;
  const taxes = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryCharge + taxes - discount;

  // GPS capture
  const requestGPS = () => {
    setGpsLoading(true);
    setGpsError(null);
    if (!navigator.geolocation) {
      setGpsError('GPS not supported by browser. Standard address will be used.');
      setGpsLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude: lat, longitude: lng, accuracy } = position.coords;
        const mapsLink = `https://www.google.com/maps?q=${lat},${lng}`;
        setGpsLocation({ lat, lng, accuracy, mapsLink, capturedAt: new Date().toISOString(), method: 'GPS' });
        setGpsLoading(false);
      },
      () => {
        setGpsError('Location permission denied. Proceeding with address.');
        setGpsLocation({ lat: 20.5937, lng: 78.9629, mapsLink: 'https://maps.google.com', capturedAt: new Date().toISOString(), method: 'DENIED' });
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Submit Order directly to Firestore
  const handlePlaceOrder = async () => {
    setLoading(true);
    setError(null);

    const nameToUse = customerName || customer?.name || 'Valued Customer';
    const phoneToUse = customerPhone || customer?.phone || '9420272066';
    const generatedId = `GHP-${Math.floor(100000 + Math.random() * 900000)}`;

    const fullAddress = [address.houseNo, address.landmark, address.area, address.city, address.district, address.state, address.pinCode]
      .filter(Boolean).join(', ');

    const orderItems = cart.map(i => ({
      name: i.product.name,
      quantity: i.quantity,
      weight: i.product.weight,
      price: i.product.price,
      subtotal: i.product.price * i.quantity,
    }));

    const deliveryAddr: DeliveryAddress = { ...address, fullAddress };
    const payStatus = paymentMethod === 'COD' ? 'PENDING' as const : 'PAID' as const;

    try {
      // Build WhatsApp message data
      const orderData: OrderMessageData = {
        orderNumber: generatedId,
        customerName: nameToUse,
        customerPhone: phoneToUse.replace(/\D/g, ''),
        customerType,
        items: orderItems,
        deliveryAddress: deliveryAddr,
        gpsLocation: gpsLocation || undefined,
        subtotal,
        discount: 0,
        deliveryCharge,
        taxes,
        totalAmount: grandTotal,
        paymentMethod,
        paymentStatus: payStatus,
        preferredDate,
        preferredTime,
      };

      // Save to Firestore
      await createOrderInFirestore({
        orderNumber: generatedId,
        customerName: nameToUse,
        customerPhone: phoneToUse.replace(/\D/g, ''),
        customerType,
        deliveryAddress: deliveryAddr,
        gpsLocation: gpsLocation || undefined,
        items: orderItems,
        subtotal,
        discount: 0,
        deliveryCharge,
        taxes,
        totalAmount: grandTotal,
        paymentMethod,
        paymentStatus: payStatus,
        preferredDate,
        preferredTime,
        deliverySlot: preferredTime,
        orderStatus: 'CONFIRMED',
        deliveryTimeline: [{ status: 'CONFIRMED', timestamp: new Date().toISOString() }],
        whatsappOptIn,
        source: 'Web Checkout',
      });

      // Build WhatsApp URL
      const waUrl = buildBusinessWhatsAppMessage(orderData);

      setOrderId(generatedId);
      setWhatsappUrl(waUrl);
      clearCart();
      setStep('success');
      setLoading(false);
    } catch (err: any) {
      setError(err.message || 'Failed to place order.');
      setLoading(false);
    }
  };

  const nextStep = () => {
    const idx = STEPS.indexOf(step);
    if (idx < STEPS.length - 2) setStep(STEPS[idx + 1]);
  };
  const prevStep = () => {
    const idx = STEPS.indexOf(step);
    if (idx > 0) setStep(STEPS[idx - 1]);
  };

  const stepIndex = STEPS.indexOf(step);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative max-w-2xl w-full bg-white dark:bg-brand-dark rounded-3xl border border-brand-gold/30 shadow-luxury max-h-[96vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        {step !== 'success' && (
          <div className="p-4 sm:p-6 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-brand-gold" />
                <h3 className="font-heading font-extrabold text-lg text-brand-forest dark:text-white">Secure Checkout</h3>
              </div>
              <button onClick={() => { setIsCheckoutOpen(false); setStep('address'); }} className="p-2 rounded-full text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Progress Bar */}
            <div className="flex items-center gap-1">
              {STEPS.slice(0, -1).map((s, i) => (
                <React.Fragment key={s}>
                  <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider ${i <= stepIndex ? 'text-brand-gold' : 'text-neutral-400'}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border-2 transition-all ${i < stepIndex ? 'bg-brand-forest border-brand-forest text-white' : i === stepIndex ? 'border-brand-gold text-brand-gold bg-brand-gold/10' : 'border-neutral-300 text-neutral-400'}`}>
                      {i < stepIndex ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                    </div>
                    <span className="hidden sm:inline">{STEP_LABELS[s]}</span>
                  </div>
                  {i < STEPS.length - 2 && <div className={`flex-1 h-0.5 rounded ${i < stepIndex ? 'bg-brand-forest' : 'bg-neutral-200 dark:bg-neutral-700'}`} />}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {error && (
            <div className="m-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {/* STEP 1: ADDRESS */}
            {step === 'address' && (
              <motion.div key="address" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Home className="w-4 h-4 text-brand-gold" />
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-forest dark:text-white">Customer & Delivery Details</h4>
                </div>

                {/* Customer Info Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase mb-1">Customer Full Name *</label>
                    <input type="text" required value={customerName} onChange={e => setCustomerName(e.target.value)}
                      placeholder="e.g. Naresh Vasave"
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase mb-1">Mobile Number *</label>
                    <input type="tel" required maxLength={10} value={customerPhone} onChange={e => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="9420272066"
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
                  </div>
                </div>

                {/* Customer Type */}
                <div>
                  <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase mb-1.5">Customer Type</label>
                  <div className="flex flex-wrap gap-2">
                    {(['Retail', 'Wholesale', 'Restaurant', 'Hotel', 'Distributor'] as CustomerType[]).map(type => (
                      <button key={type} type="button" onClick={() => setCustomerType(type)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${customerType === type ? 'bg-brand-forest text-brand-gold border-brand-gold/30' : 'border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300'}`}>
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase mb-1">House / Flat / Street Address *</label>
                    <input type="text" required value={address.houseNo} onChange={e => setAddress(a => ({ ...a, houseNo: e.target.value }))}
                      placeholder="e.g. Panbari Utarpada, Post Talai"
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase mb-1">Area / Village *</label>
                    <input type="text" required value={address.area} onChange={e => setAddress(a => ({ ...a, area: e.target.value }))}
                      placeholder="e.g. Tal. Dhadgaon"
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase mb-1">City / District *</label>
                    <input type="text" required value={address.city} onChange={e => setAddress(a => ({ ...a, city: e.target.value }))}
                      placeholder="Nandurbar"
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase mb-1">PIN Code *</label>
                    <input type="text" required maxLength={6} value={address.pinCode} onChange={e => setAddress(a => ({ ...a, pinCode: e.target.value.replace(/\D/g, '') }))}
                      placeholder="425414"
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase mb-1">Preferred Delivery Date *</label>
                    <input type="date" value={preferredDate} onChange={e => setPreferredDate(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 uppercase mb-1">Special Delivery Instructions</label>
                    <input type="text" value={address.deliveryInstructions} onChange={e => setAddress(a => ({ ...a, deliveryInstructions: e.target.value }))}
                      placeholder="e.g. Call upon arrival, fresh cut required, etc."
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold" />
                  </div>
                </div>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 cursor-pointer">
                  <input type="checkbox" checked={whatsappOptIn} onChange={e => setWhatsappOptIn(e.target.checked)} className="accent-emerald-500 w-4 h-4" />
                  <div className="text-xs">
                    <span className="font-bold text-emerald-700 dark:text-emerald-300">📱 WhatsApp Order Confirmation (+91 9420272066)</span>
                    <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">Send instant pre-filled order receipt to business WhatsApp.</p>
                  </div>
                </label>
              </motion.div>
            )}

            {/* STEP 2: GPS LOCATION */}
            {step === 'location' && (
              <motion.div key="location" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Navigation className="w-4 h-4 text-brand-gold" />
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-forest dark:text-white">Live GPS Location</h4>
                </div>

                {!gpsLocation ? (
                  <button onClick={requestGPS} disabled={gpsLoading}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-forest to-brand-gold text-white py-4 rounded-2xl font-heading font-extrabold text-sm uppercase tracking-wider shadow-gold-glow hover:scale-[1.02] transition-all disabled:opacity-70">
                    {gpsLoading ? <><Loader2 className="w-5 h-5 animate-spin" /><span>Fetching location...</span></> : <><Navigation className="w-5 h-5" /><span>📍 Share My GPS Location</span></>}
                  </button>
                ) : (
                  <div className="p-4 rounded-2xl border border-emerald-300 bg-emerald-50 text-xs">
                    <div className="font-bold text-emerald-800">✅ GPS Location Captured</div>
                    <div className="text-emerald-700 mt-1">{gpsLocation.mapsLink}</div>
                  </div>
                )}

                <p className="text-[10px] text-neutral-400 text-center">
                  GPS location helps our delivery agent find your exact location. You can skip this step and continue with your address.
                </p>
              </motion.div>
            )}

            {/* STEP 3: REVIEW */}
            {step === 'review' && (
              <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-4 h-4 text-brand-gold" />
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-forest dark:text-white">Review Your Order</h4>
                </div>

                <div className="space-y-2">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex items-center justify-between p-3 rounded-xl bg-brand-ivory dark:bg-brand-deep border border-brand-forest/10 text-xs">
                      <div>
                        <div className="font-bold text-brand-forest dark:text-white">{item.product.name}</div>
                        <div className="text-neutral-500">{item.product.weight} × {item.quantity}</div>
                      </div>
                      <div className="font-extrabold text-brand-gold">₹{item.product.price * item.quantity}</div>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-brand-forest/5 dark:bg-brand-forest/20 border border-brand-gold/20 text-xs space-y-1.5">
                  <div className="flex justify-between text-neutral-600 dark:text-neutral-300"><span>Subtotal</span><span className="font-bold">₹{subtotal}</span></div>
                  <div className="flex justify-between text-neutral-600 dark:text-neutral-300"><span>Delivery Charges</span><span className={`font-bold ${deliveryCharge === 0 ? 'text-emerald-500' : ''}`}>{deliveryCharge === 0 ? 'FREE ✅' : `₹${deliveryCharge}`}</span></div>
                  <div className="flex justify-between text-neutral-600 dark:text-neutral-300"><span>GST (5%)</span><span className="font-bold">₹{taxes}</span></div>
                  <div className="flex justify-between text-brand-forest dark:text-brand-gold font-extrabold text-sm pt-1.5 border-t border-brand-gold/20"><span>Total Payable</span><span>₹{grandTotal}</span></div>
                </div>
              </motion.div>
            )}

            {/* STEP 4: PAYMENT */}
            {step === 'payment' && (
              <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="w-4 h-4 text-brand-gold" />
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-forest dark:text-white">Select Payment Method</h4>
                </div>
                {[
                  { id: 'UPI', label: 'UPI / QR Code Payment', desc: 'PhonePe, GPay, Paytm, BHIM', icon: <QrCode className="w-5 h-5 text-emerald-500" /> },
                  { id: 'Card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: <CreditCard className="w-5 h-5 text-blue-500" /> },
                  { id: 'NetBanking', label: 'Net Banking', desc: 'All major Indian banks', icon: <Building className="w-5 h-5 text-purple-500" /> },
                  { id: 'COD', label: 'Cash on Delivery', desc: 'Pay when order arrives', icon: <Banknote className="w-5 h-5 text-amber-500" /> },
                ].map(pm => (
                  <label key={pm.id} className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${paymentMethod === pm.id ? 'border-brand-gold bg-brand-forest/10 dark:bg-white/5' : 'border-neutral-200 dark:border-neutral-800'}`}>
                    {pm.icon}
                    <div className="flex-1">
                      <div className="font-bold text-sm text-brand-forest dark:text-white">{pm.label}</div>
                      <div className="text-[10px] text-neutral-500">{pm.desc}</div>
                    </div>
                    <input type="radio" name="payment" checked={paymentMethod === pm.id as PaymentMethod} onChange={() => setPaymentMethod(pm.id as PaymentMethod)} className="accent-brand-gold w-4 h-4" />
                  </label>
                ))}
                <div className="text-center pt-2">
                  <div className="font-heading font-black text-3xl text-brand-gold">₹{grandTotal}</div>
                  <div className="text-xs text-neutral-500">Total payable amount</div>
                </div>
              </motion.div>
            )}

            {/* STEP 5: SUCCESS */}
            {step === 'success' && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-6 sm:p-10 text-center space-y-5">
                <div className="relative mx-auto w-24 h-24">
                  <div className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-14 h-14 text-emerald-500" />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white mb-1">Order Saved in Database! 🎉</h3>
                  <p className="text-xs text-neutral-500">Your order has been permanently recorded in our system.</p>
                </div>
                <div className="bg-brand-ivory dark:bg-brand-deep p-4 rounded-2xl border border-brand-gold/30 inline-block">
                  <div className="text-xs text-neutral-500 mb-1">Order ID</div>
                  <div className="font-heading font-black text-xl text-brand-gold">{orderId}</div>
                  <div className="text-xs text-neutral-500 mt-1">📅 {preferredDate} | {preferredTime}</div>
                </div>

                {/* WhatsApp Order Action */}
                <div className="space-y-3">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3.5 rounded-xl font-heading font-bold text-xs uppercase shadow-sm hover:bg-green-600 transition-all">
                    <MessageCircle className="w-4 h-4" />
                    <span>📦 Open WhatsApp Order (+91 9420272066)</span>
                  </a>
                  <button onClick={() => { setIsCheckoutOpen(false); setStep('address'); }}
                    className="w-full py-3 rounded-xl border border-neutral-300 text-xs font-bold text-neutral-700 hover:border-brand-gold transition-all">
                    Close & Return to Website
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Buttons */}
        {step !== 'success' && (
          <div className="p-4 sm:p-6 border-t border-neutral-200 dark:border-neutral-800 shrink-0 flex items-center justify-between gap-3">
            {step !== 'address' ? (
              <button onClick={prevStep} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-xs font-bold text-neutral-600 dark:text-neutral-300">
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}

            {step === 'payment' ? (
              <button onClick={handlePlaceOrder} disabled={loading || !customerName || !customerPhone}
                className="flex items-center gap-2 bg-gradient-to-r from-brand-forest to-brand-gold text-white px-8 py-3 rounded-xl font-heading font-extrabold text-xs uppercase shadow-gold-glow hover:scale-[1.02] transition-all disabled:opacity-60">
                {loading ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Saving Order...</span></> : <><ShieldCheck className="w-4 h-4" /><span>Place Order — ₹{grandTotal}</span></>}
              </button>
            ) : (
              <button onClick={nextStep} disabled={step === 'address' && (!customerName || !customerPhone)}
                className="flex items-center gap-2 bg-brand-forest text-brand-gold px-6 py-3 rounded-xl font-heading font-bold text-xs uppercase hover:bg-brand-dark transition-all disabled:opacity-50">
                <span>Continue</span><ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};
