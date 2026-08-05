'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { listenToOrder, FirestoreOrder } from '@/lib/client/firebaseOrders';
import {
  CheckCircle2, Package, MapPin, Phone, MessageCircle,
  Star, Navigation, RefreshCw, AlertCircle
} from 'lucide-react';

const STATUS_STEPS = [
  { key: 'CONFIRMED',        label: 'Order Confirmed',    icon: '✅', desc: 'Your order has been received and confirmed.' },
  { key: 'PROCESSING',       label: 'Being Prepared',     icon: '🐓', desc: 'Our farm team is preparing your fresh order.' },
  { key: 'PACKED',           label: 'Packed',             icon: '📦', desc: 'Your order is packed and ready for dispatch.' },
  { key: 'DISPATCHED',       label: 'Dispatched',         icon: '🚗', desc: 'Your order is on its way with our delivery partner.' },
  { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery',   icon: '🛵', desc: 'Our delivery agent is near your location!' },
  { key: 'DELIVERED',        label: 'Delivered',          icon: '🎉', desc: 'Your order has been delivered successfully!' },
];

function TrackingContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id') || '';

  const [order, setOrder] = useState<FirestoreOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [manualId, setManualId] = useState('');

  useEffect(() => {
    if (!orderId) { setLoading(false); return; }
    setLoading(true);
    setNotFound(false);
    const unsubscribe = listenToOrder(orderId, (found) => {
      setOrder(found);
      if (!found) setNotFound(true);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [orderId]);

  const currentStatusIndex = order
    ? STATUS_STEPS.findIndex(s => s.key === order.orderStatus)
    : 0;

  return (
    <main className="min-h-screen bg-brand-dark text-white font-body">
      {/* Header */}
      <header className="bg-black/60 border-b border-brand-gold/30 px-4 py-4 flex items-center gap-3 sticky top-0 z-40 backdrop-blur-md">
        <a href="/" className="w-9 h-9 rounded-xl bg-brand-forest text-brand-gold flex items-center justify-center font-bold border border-brand-gold/30">🪶</a>
        <div>
          <div className="font-heading font-extrabold text-sm text-white">GAVRAN HERITAGE POULTRY</div>
          <div className="text-[10px] text-brand-gold font-semibold uppercase">Live Order Tracking</div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">

        {/* Search / Enter Order ID */}
        {!orderId && (
          <div className="bg-black/40 rounded-3xl p-6 border border-brand-gold/30 space-y-4">
            <h2 className="font-heading font-extrabold text-lg text-brand-gold">Track Your Order</h2>
            <p className="text-xs text-neutral-400">Enter your Order ID to check live delivery status.</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={manualId}
                onChange={e => setManualId(e.target.value.toUpperCase())}
                placeholder="e.g. GHP-123456"
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:border-brand-gold"
              />
              <a
                href={`/track?id=${manualId}`}
                className="px-4 py-2.5 rounded-xl bg-brand-forest text-brand-gold font-bold text-sm border border-brand-gold/30"
              >
                Track
              </a>
            </div>
          </div>
        )}

        {/* Loading */}
        {orderId && loading && (
          <div className="flex items-center justify-center py-16 gap-3 text-brand-gold animate-pulse">
            <RefreshCw className="w-6 h-6 animate-spin" />
            <span className="font-heading font-bold">Loading order details...</span>
          </div>
        )}

        {/* Not Found */}
        {orderId && !loading && notFound && (
          <div className="bg-black/40 rounded-3xl p-6 border border-amber-500/30 text-center space-y-3">
            <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
            <div className="text-amber-400 font-bold">Order not found: {orderId}</div>
            <p className="text-xs text-neutral-400">Please check your Order ID or contact support.</p>
            <a href="/track" className="text-brand-gold underline text-xs">Try another Order ID</a>
          </div>
        )}

        {/* Order Found */}
        {order && (
          <>
            {/* Order Header */}
            <div className="bg-black/40 rounded-3xl p-6 border border-brand-gold/30 text-center">
              <div className="text-xs text-neutral-400 uppercase font-bold mb-1">Tracking Order</div>
              <div className="font-heading font-black text-3xl text-brand-gold mb-2">{orderId}</div>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-neutral-300">
                <span>👤 {order.customerName}</span>
                <span>📅 {order.preferredDate}</span>
                <span>💰 ₹{order.totalAmount}</span>
              </div>
            </div>

            {/* Status Timeline */}
            <div className="bg-black/40 rounded-3xl p-6 border border-white/10 space-y-3">
              <h2 className="font-heading font-extrabold text-base text-white mb-4">📦 Live Delivery Status</h2>
              {STATUS_STEPS.map((s, i) => {
                const isDone = i <= currentStatusIndex;
                const isCurrent = i === currentStatusIndex;
                return (
                  <div key={s.key} className={`flex items-start gap-3 p-3 rounded-2xl transition-all ${isCurrent ? 'bg-brand-forest/30 border border-brand-gold/30' : isDone ? 'opacity-80' : 'opacity-30'}`}>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-lg shrink-0 border-2 ${isCurrent ? 'border-brand-gold bg-brand-forest/50 animate-pulse' : isDone ? 'border-emerald-500 bg-emerald-900' : 'border-neutral-700 bg-neutral-900'}`}>
                      {isDone ? s.icon : '○'}
                    </div>
                    <div className="flex-1">
                      <div className={`font-bold text-sm ${isCurrent ? 'text-brand-gold' : isDone ? 'text-white' : 'text-neutral-500'}`}>{s.label}</div>
                      <div className={`text-xs ${isCurrent ? 'text-neutral-200' : 'text-neutral-500'}`}>{s.desc}</div>
                    </div>
                    {isCurrent && <span className="text-[10px] bg-brand-gold text-brand-forest font-black px-2 py-0.5 rounded-full shrink-0">CURRENT</span>}
                  </div>
                );
              })}
            </div>

            {/* Delivery Address + Map */}
            {order.deliveryAddress && (
              <div className="bg-black/40 rounded-3xl p-6 border border-white/10 space-y-3">
                <h3 className="font-heading font-bold text-sm text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-gold" /> Delivery Address
                </h3>
                <div className="text-xs text-neutral-300 leading-relaxed">
                  {[order.deliveryAddress.houseNo, order.deliveryAddress.landmark, order.deliveryAddress.area,
                    order.deliveryAddress.city, order.deliveryAddress.district, order.deliveryAddress.state,
                    order.deliveryAddress.pinCode].filter(Boolean).join(', ')}
                </div>
                {order.gpsLocation?.method === 'GPS' && (
                  <>
                    <a href={order.gpsLocation.mapsLink} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-brand-gold text-xs font-bold">
                      <Navigation className="w-3.5 h-3.5" /> Open in Google Maps ↗
                    </a>
                    <div className="rounded-xl overflow-hidden h-36 border border-white/10">
                      <iframe
                        src={`https://maps.google.com/maps?q=${order.gpsLocation.lat},${order.gpsLocation.lng}&z=15&output=embed`}
                        className="w-full h-full border-0" loading="lazy" title="Delivery Map"
                      />
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Items */}
            <div className="bg-black/40 rounded-3xl p-6 border border-white/10">
              <h3 className="font-heading font-bold text-sm text-white mb-4 flex items-center gap-2">
                <Package className="w-4 h-4 text-brand-gold" /> Items Ordered
              </h3>
              <div className="space-y-2">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-xs border-b border-white/5 pb-2">
                    <span className="text-neutral-300">{item.name} × {item.quantity}</span>
                    <span className="text-brand-gold font-bold">₹{item.subtotal || item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-sm pt-2 text-white">
                  <span>Total</span>
                  <span className="text-brand-gold">₹{order.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Support Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a href="tel:+919420272066"
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-brand-forest text-brand-gold font-bold text-xs border border-brand-gold/30">
                <Phone className="w-4 h-4" /> Call Support
              </a>
              <a href={`https://wa.me/919420272066?text=${encodeURIComponent(`Hi, I need help with order ${orderId}`)}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-[#25D366] text-white font-bold text-xs">
                <MessageCircle className="w-4 h-4" /> WhatsApp Help
              </a>
            </div>

            {/* Rating (shown when delivered) */}
            {order.orderStatus === 'DELIVERED' && !feedbackSubmitted && (
              <div className="bg-gradient-to-r from-brand-forest/40 to-black/60 rounded-3xl p-6 border border-brand-gold/30 space-y-4">
                <h3 className="font-heading font-extrabold text-sm text-brand-gold">⭐ Rate Your Experience</h3>
                <div className="flex items-center gap-2 justify-center">
                  {[1,2,3,4,5].map(star => (
                    <button key={star} onClick={() => setRating(star)}>
                      <Star className={`w-8 h-8 transition-all ${star <= rating ? 'text-brand-gold fill-brand-gold' : 'text-neutral-600'}`} />
                    </button>
                  ))}
                </div>
                <button onClick={() => setFeedbackSubmitted(true)} disabled={!rating}
                  className="w-full py-3 rounded-xl bg-brand-gold text-brand-forest font-extrabold text-xs uppercase disabled:opacity-50">
                  Submit Feedback
                </button>
              </div>
            )}
            {feedbackSubmitted && (
              <div className="bg-emerald-900/40 rounded-3xl p-6 text-center border border-emerald-500/30">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                <div className="font-bold text-emerald-400">Thank you for your feedback! 🙏</div>
              </div>
            )}
          </>
        )}

        <div className="text-center">
          <a href="/" className="text-xs text-neutral-500 underline hover:text-brand-gold">← Return to Gavran Heritage Poultry</a>
        </div>
      </div>
    </main>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-brand-dark flex items-center justify-center text-brand-gold font-heading font-bold animate-pulse">
        Loading...
      </div>
    }>
      <TrackingContent />
    </Suspense>
  );
}
