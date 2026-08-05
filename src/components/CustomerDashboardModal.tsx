'use client';

import React, { useState, useEffect } from 'react';
import { usePortal } from '@/context/PortalContext';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { getCustomerProfile, getCustomerOrders } from '@/lib/client/firebaseOrders';
import { enterpriseTranslations } from '@/data/enterpriseTranslations';
import { motion } from 'framer-motion';
import { X, User, Package, RefreshCw, Award, LogOut, Phone, ShieldCheck, MapPin, Calendar, ShoppingBag, Loader2 } from 'lucide-react';

export const CustomerDashboardModal: React.FC = () => {
  const { isCustomerDashboardOpen, setIsCustomerDashboardOpen } = usePortal();
  const { language } = useLanguage();
  const { customer, logoutCustomer } = useAuth();
  const t = enterpriseTranslations[language].customerPortal;

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'subscriptions' | 'rewards'>('profile');
  const [profileData, setProfileData] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isCustomerDashboardOpen && customer?.phone) {
      setLoading(true);
      Promise.all([
        getCustomerProfile(customer.phone),
        getCustomerOrders(customer.phone),
      ]).then(([profile, customerOrders]) => {
        setProfileData(profile);
        setOrders(customerOrders || []);
      }).finally(() => setLoading(false));
    }
  }, [isCustomerDashboardOpen, customer]);

  if (!isCustomerDashboardOpen) return null;

  const handleLogout = async () => {
    await logoutCustomer();
    setIsCustomerDashboardOpen(false);
  };

  const regDateFormatted = profileData?.createdAt?.toDate
    ? profileData.createdAt.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Active Account';

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative max-w-3xl w-full bg-white dark:bg-brand-dark rounded-3xl p-6 sm:p-8 border border-brand-gold/30 shadow-luxury max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={() => setIsCustomerDashboardOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-forest text-brand-gold flex items-center justify-center font-bold text-xl border border-brand-gold/30">
              👤
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-brand-forest dark:text-white">
                {customer ? customer.name : t.title}
              </h3>
              <span className="font-body text-xs text-brand-gold font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
                Verified Mobile Account (+91 {customer?.phone || '—'})
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-heading font-extrabold uppercase tracking-wider transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-neutral-200 dark:border-neutral-800 pb-4">
          {[
            { id: 'profile', label: t.tabProfile, icon: <User className="w-4 h-4" /> },
            { id: 'orders', label: t.tabOrders, icon: <Package className="w-4 h-4" /> },
            { id: 'subscriptions', label: t.tabSubscriptions, icon: <RefreshCw className="w-4 h-4" /> },
            { id: 'rewards', label: 'Rewards', icon: <Award className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-heading font-bold text-xs uppercase tracking-wider transition-all ${
                activeTab === tab.id
                  ? 'bg-brand-forest text-brand-gold shadow-sm'
                  : 'bg-brand-ivory dark:bg-brand-deep text-neutral-700 dark:text-neutral-300'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-12 text-center text-neutral-400">
            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-brand-gold" />
            <p className="text-xs">Loading profile from Firestore...</p>
          </div>
        ) : (
          <>
            {activeTab === 'profile' && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-brand-ivory dark:bg-brand-deep border border-brand-forest/10 flex items-center justify-between">
                  <div>
                    <div className="text-neutral-500 font-bold uppercase mb-1">Customer Profile</div>
                    <div className="text-base font-extrabold text-brand-forest dark:text-white">
                      {customer?.name || 'Customer'}
                    </div>
                    <div className="text-neutral-600 dark:text-neutral-300 mt-1 flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-brand-gold" />
                      <span>Mobile: +91 {customer?.phone}</span>
                    </div>
                    <div className="text-neutral-500 mt-1 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                      <span>Member Since: {regDateFormatted}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-brand-forest/20 text-brand-gold font-bold text-xs">
                    {profileData?.buyerType || customer?.buyerType || 'HOUSEHOLD'}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-brand-ivory dark:bg-brand-deep border border-brand-forest/10">
                  <div className="text-neutral-500 font-bold uppercase mb-2 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-brand-gold" />
                    <span>Saved Delivery Addresses</span>
                  </div>
                  {profileData?.addresses && profileData.addresses.length > 0 ? (
                    <div className="space-y-2">
                      {profileData.addresses.map((addr: any, idx: number) => (
                        <div key={idx} className="p-3 rounded-xl bg-white dark:bg-brand-dark border border-neutral-200 dark:border-neutral-800">
                          <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                            {addr.houseNo || addr.area || addr.street}, {addr.city}
                          </p>
                          <p className="text-neutral-500">{addr.state || 'Maharashtra'} - {addr.pinCode || addr.postalCode}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-neutral-500">No address saved yet. Address will be saved during checkout.</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-3 text-xs">
                {orders.length > 0 ? (
                  orders.map((ord: any) => (
                    <div key={ord.id || ord.orderNumber} className="p-4 rounded-2xl bg-brand-ivory dark:bg-brand-deep border border-brand-forest/10 flex items-center justify-between">
                      <div>
                        <div className="font-heading font-extrabold text-sm text-brand-forest dark:text-brand-gold">{ord.orderNumber}</div>
                        <div className="text-neutral-500">
                          {ord.createdAt?.toDate ? ord.createdAt.toDate().toLocaleDateString('en-IN') : 'Recent'} • {ord.items?.length || 1} items
                        </div>
                        <div className="text-neutral-400 text-[10px] mt-0.5">
                          {typeof ord.deliveryAddress === 'object' ? `${ord.deliveryAddress?.area || ''}, ${ord.deliveryAddress?.city || ''}` : ord.shippingAddress || ''}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-heading font-black text-sm text-brand-forest dark:text-white">₹{ord.totalAmount}</div>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full inline-block mt-1">
                          {ord.orderStatus}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center bg-brand-ivory dark:bg-brand-deep rounded-2xl border border-neutral-200 dark:border-neutral-800">
                    <ShoppingBag className="w-8 h-8 mx-auto text-neutral-400 mb-2" />
                    <p className="font-bold text-neutral-700 dark:text-neutral-300">No order history yet</p>
                    <p className="text-neutral-500 text-xs mt-1">Place your first fresh Gavran Heritage poultry order today!</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'subscriptions' && (
              <div className="p-4 rounded-2xl bg-brand-forest/10 border border-brand-gold/40 text-xs space-y-2">
                <div className="flex items-center gap-2 text-brand-gold font-bold text-sm">
                  <RefreshCw className="w-4 h-4" /> Active Household Weekly Subscription
                </div>
                <p className="text-neutral-700 dark:text-neutral-300">
                  Scheduled delivery: Every Saturday Morning (7:00 AM - 10:00 AM). Fresh free-range native chicken + organic eggs.
                </p>
              </div>
            )}

            {activeTab === 'rewards' && (
              <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-forest to-brand-dark text-white space-y-3">
                <div className="font-heading font-bold text-xs uppercase tracking-widest text-brand-gold">VIP Heritage Rewards</div>
                <div className="font-heading font-black text-4xl text-brand-gold">
                  {profileData?.rewardPoints || 250} Points
                </div>
                <p className="text-xs text-neutral-200">Redeem points for discounts on your native poultry orders!</p>
              </div>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
};
