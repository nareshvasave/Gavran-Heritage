'use client';

import React from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { enterpriseTranslations } from '@/data/enterpriseTranslations';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, Clock } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    setIsCheckoutOpen,
    removeFromCart, 
    updateQuantity, 
    totalPrice,
    deliverySlot,
    setDeliverySlot,
    generateWhatsAppCartUrl
  } = useCart();

  const { language } = useLanguage();
  const t = enterpriseTranslations[language].cartDrawer;

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-md bg-white dark:bg-brand-dark h-full shadow-luxury flex flex-col justify-between border-l border-brand-gold/30"
      >
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-brand-gold" />
            <h3 className="font-heading font-extrabold text-xl text-brand-forest dark:text-white">
              {t.title}
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="p-6 flex-1 overflow-y-auto space-y-4">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-4 p-4 rounded-2xl bg-brand-ivory dark:bg-brand-deep border border-brand-forest/10 dark:border-brand-mint/20"
              >
                <div className="relative h-16 w-16 rounded-xl overflow-hidden shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-bold text-sm text-brand-forest dark:text-white truncate">
                    {language === 'en' ? item.product.name : item.product.nameMr}
                  </h4>
                  <p className="font-body text-xs text-neutral-500">{item.product.weight}</p>
                  <div className="font-heading font-extrabold text-sm text-brand-gold mt-1">
                    ₹{item.product.price * item.quantity}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="p-1 rounded-md bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-heading font-bold text-xs w-4 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-1 rounded-md bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-1 text-rose-500 hover:text-rose-700 ml-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 text-neutral-500 font-body text-sm">
              {t.emptyMsg}
            </div>
          )}
        </div>

        {/* Footer & Checkout Trigger */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-neutral-200 dark:border-neutral-800 bg-brand-ivory dark:bg-brand-deep space-y-4">
            
            {/* Delivery Slot */}
            <div>
              <label className="block font-heading font-bold text-xs text-neutral-700 dark:text-neutral-300 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-brand-gold" /> {t.selectSlot}
              </label>
              <select
                value={deliverySlot}
                onChange={(e) => setDeliverySlot(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-brand-dark text-xs text-neutral-900 dark:text-white"
              >
                <option value="Morning Slot (7:00 AM - 10:00 AM)">Morning Slot (7:00 AM - 10:00 AM)</option>
                <option value="Afternoon Slot (12:00 PM - 3:00 PM)">Afternoon Slot (12:00 PM - 3:00 PM)</option>
                <option value="Evening Slot (5:00 PM - 8:00 PM)">Evening Slot (5:00 PM - 8:00 PM)</option>
              </select>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-neutral-600 dark:text-neutral-300">
                <span>{t.subtotal}</span>
                <span className="font-bold">₹{totalPrice}</span>
              </div>
              <div className="flex justify-between text-neutral-600 dark:text-neutral-300">
                <span>{t.deliveryFee}</span>
                <span className="font-bold text-brand-mint">{t.freeFee}</span>
              </div>
              <div className="flex justify-between text-base font-heading font-extrabold text-brand-forest dark:text-brand-gold pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <span>Total Amount</span>
                <span>₹{totalPrice}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full bg-brand-forest text-white py-3.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider shadow-luxury hover:bg-brand-dark transition-all"
              >
                {t.checkoutBtn}
              </button>

              <a
                href={generateWhatsAppCartUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-heading font-bold text-xs uppercase shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>{t.whatsappBtn}</span>
              </a>
            </div>

          </div>
        )}

      </motion.div>
    </div>
  );
};
