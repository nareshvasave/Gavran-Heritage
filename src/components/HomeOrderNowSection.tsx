'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { useProductStore } from '@/utils/productStore';
import { Product, CategoryType } from '@/types/commerce';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  MessageCircle,
  Star,
  Search,
  Check,
  X,
  Heart,
  Eye,
  Zap,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Truck,
  Plus,
  Minus,
  ArrowRight
} from 'lucide-react';

export const HomeOrderNowSection: React.FC = () => {
  const { language } = useLanguage();
  const { addToCart, setIsCheckoutOpen, toggleWishlist, wishlist } = useCart();
  const { products } = useProductStore();

  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const isMr = language === 'mr';

  const categories = [
    { id: 'all', label: isMr ? 'सर्व (All)' : 'All Products' },
    { id: 'live', label: isMr ? 'जिवंत कोंबडी (Live Hens 1 - 2 kg)' : 'Live Hens (1.0 kg - 2.0 kg)' },
    { id: 'eggs', label: isMr ? 'सेंद्रिय गावरान अंडी (Organic Eggs)' : 'Organic Gavran Eggs' },
  ] as const;

  const filteredProducts = products.filter((prod) => {
    const matchesCategory = activeCategory === 'all' || prod.category === activeCategory;
    const nameToSearch = isMr ? prod.nameMr || prod.name : prod.name;
    const matchesSearch =
      nameToSearch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleQuantityChange = (id: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] || 1;
      const updated = Math.max(1, current + delta);
      return { ...prev, [id]: updated };
    });
  };

  const getQty = (id: string) => quantities[id] || 1;

  const handleAddToCart = (prod: Product, openCheckout = false) => {
    const qty = getQty(prod.id);
    addToCart(prod, qty);

    const title = isMr ? prod.nameMr || prod.name : prod.name;
    setAddedToast(`Added ${qty}x "${title}" to your order cart!`);
    setTimeout(() => setAddedToast(null), 3500);

    if (openCheckout) {
      setIsCheckoutOpen(true);
    }
  };

  const getWhatsAppUrlForProduct = (prod: Product) => {
    const name = isMr ? prod.nameMr || prod.name : prod.name;
    const qty = getQty(prod.id);
    const total = prod.price * qty;
    const text = `Hi Gavran Heritage Poultry, I would like to order:\n\n• Product: ${name}\n• Quantity: ${qty}\n• Weight Class: ${prod.weight}\n• Total Price: ₹${total}\n\nPlease confirm availability and dispatch schedule.`;
    return `https://wa.me/919420272066?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="order-now" className="relative z-20 py-16 max-w-[1440px] 2xl:max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12">
      {/* Toast Alert */}
      <AnimatePresence>
        {addedToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-4 z-50 bg-gradient-to-r from-brand-forest to-brand-gold text-white px-5 py-3 rounded-2xl shadow-luxury border border-brand-gold/40 text-xs font-heading font-extrabold flex items-center gap-2 backdrop-blur-md"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{addedToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Glassmorphic Container replacing old TrustBar */}
      <div
        className="rounded-3xl p-6 sm:p-10 gold-top-line transition-all"
        style={{
          background: 'linear-gradient(145deg, rgba(10, 15, 12, 0.9) 0%, rgba(0, 0, 0, 0.8) 100%)',
          backdropFilter: 'blur(48px)',
          WebkitBackdropFilter: 'blur(48px)',
          border: '1px solid rgba(212, 160, 23, 0.25)',
          boxShadow: '0 25px 70px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
        }}
      >
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="section-chip mb-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs font-heading font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 fill-brand-gold animate-pulse" />
            {isMr ? 'ऑनलाइन ऑर्डर करा • थेट फार्म वरून ताजी आवक' : 'ORDER NOW • DIRECT FROM NANDURBAR FARMS'}
          </span>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight mt-2 leading-tight">
            {isMr ? (
              <>
                अस्सल <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-yellow-200 to-amber-400">गावरान व्हरायटीज</span> ऑर्डर करा
              </>
            ) : (
              <>
                Order Authentic <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-yellow-200 to-amber-400">Gavran Varieties</span> Directly
              </>
            )}
          </h2>

          <p className="font-body text-xs sm:text-sm text-white/70 max-w-2xl mx-auto mt-3 leading-relaxed">
            {isMr
              ? 'अस्सल १.० किलो, १.५ किलो आणि २.० किलो जिवंत गावरान कोंबड्या आणि सेंद्रिय अंड्यांचे थेट ऑर्डर करा. (आम्ही मटण विकत नाही - फक्त जिवंत पक्षी आणि अंडी).'
              : 'Order 100% genuine live free-range native hens (1.0 kg, 1.5 kg & 2.0 kg) and organic country eggs directly from farm pastures. We sell Live Hens and Eggs only.'}
          </p>

          {/* Quick Search & Count Bar */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-brand-gold absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isMr ? 'शोधण्यासाठी नाव टाइप करा...' : 'Search varieties (e.g. hen, eggs, curry cut)...'}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/10 border border-white/15 text-white text-xs placeholder:text-white/40 focus:outline-none focus:border-brand-gold focus:bg-black/60 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-white/50 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <span className="text-[11px] font-heading font-extrabold text-brand-gold bg-black/40 px-3 py-2 rounded-xl border border-white/10 whitespace-nowrap">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Variety Available' : 'Varieties Available'}
            </span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as CategoryType)}
                className={`px-4 py-2 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-forest to-emerald-800 text-brand-gold shadow-gold-glow border border-brand-gold scale-105'
                    : 'bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 hover:border-brand-gold/40'
                }`}
              >
                {cat.id === 'all' && <Sparkles className="w-3.5 h-3.5 text-brand-gold" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Varieties Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-black/40 rounded-2xl border border-white/10">
            <p className="text-white/60 text-xs font-heading">
              No matching varieties found for "{searchQuery}".
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="mt-3 text-xs text-brand-gold underline font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredProducts.map((prod) => {
                const isWishlisted = wishlist.includes(prod.id);
                const title = isMr ? prod.nameMr || prod.name : prod.name;
                const desc = isMr ? prod.descriptionMr || prod.description : prod.description;
                const qty = getQty(prod.id);
                const totalPrice = prod.price * qty;

                return (
                  <motion.div
                    key={prod.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="group relative rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
                    style={{
                      background: 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0.4) 100%)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                    }}
                  >
                    {/* Hover Glow Border */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-brand-gold/50 shadow-[inset_0_0_25px_rgba(212,160,23,0.1)]" />

                    <div>
                      {/* Image Header */}
                      <div className="relative h-52 w-full overflow-hidden bg-black/40">
                        <Image
                          src={prod.image}
                          alt={title}
                          fill
                          className="object-cover group-hover:scale-108 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* Badge */}
                        {prod.badge && (
                          <span className="absolute top-3 left-3 bg-brand-gold text-brand-forest font-heading font-black text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-lg shadow-md border border-amber-300/40">
                            {prod.badge}
                          </span>
                        )}

                        {/* Stock status indicator */}
                        <span className="absolute top-3 right-3 bg-emerald-950/80 backdrop-blur-md text-emerald-400 text-[10px] font-extrabold px-2.5 py-1 rounded-lg border border-emerald-500/30 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          IN STOCK
                        </span>

                        {/* Quick View Button on Image */}
                        <button
                          onClick={() => setSelectedProduct(prod)}
                          className="absolute bottom-3 right-3 p-2 rounded-xl bg-black/60 backdrop-blur-md text-white/80 hover:text-white hover:bg-brand-forest transition-all border border-white/10"
                          title="Quick Details"
                        >
                          <Eye className="w-4 h-4 text-brand-gold" />
                        </button>

                        {/* Wishlist Button */}
                        <button
                          onClick={() => toggleWishlist(prod.id)}
                          className={`absolute bottom-3 left-3 p-2 rounded-xl backdrop-blur-md transition-all border border-white/10 ${
                            isWishlisted ? 'bg-rose-500 text-white' : 'bg-black/60 text-white/80 hover:text-rose-400'
                          }`}
                        >
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      </div>

                      {/* Content Info */}
                      <div className="p-5">
                        {/* Rating & Weight */}
                        <div className="flex items-center justify-between text-xs text-white/60 mb-2">
                          <div className="flex items-center gap-1 text-brand-gold font-bold">
                            <Star className="w-3.5 h-3.5 fill-brand-gold" />
                            <span>{prod.rating || 4.9}</span>
                            <span className="text-white/40 font-normal">({prod.reviewsCount || 85})</span>
                          </div>
                          <span className="font-heading font-extrabold text-brand-mint bg-brand-forest/30 px-2 py-0.5 rounded border border-brand-mint/20 text-[11px]">
                            {prod.weight}
                          </span>
                        </div>

                        <h3 className="font-heading font-extrabold text-base text-white group-hover:text-brand-gold transition-colors duration-200 line-clamp-1">
                          {title}
                        </h3>

                        <p className="font-body text-xs text-white/60 mt-1.5 line-clamp-2 leading-relaxed">
                          {desc}
                        </p>

                        {/* Price & Quantity Control */}
                        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                          <div>
                            <div className="text-[10px] text-white/40 uppercase font-bold">Unit Price</div>
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-heading font-black text-xl text-brand-gold">
                                ₹{prod.price}
                              </span>
                              {prod.originalPrice && (
                                <span className="text-xs text-white/40 line-through">
                                  ₹{prod.originalPrice}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Quantity Counter */}
                          <div className="flex items-center gap-2 bg-black/60 p-1 rounded-xl border border-white/15">
                            <button
                              onClick={() => handleQuantityChange(prod.id, -1)}
                              className="p-1 rounded-lg hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-heading font-extrabold text-xs text-white px-2">
                              {qty}
                            </span>
                            <button
                              onClick={() => handleQuantityChange(prod.id, 1)}
                              className="p-1 rounded-lg hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5 text-brand-gold" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons Footer */}
                    <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleAddToCart(prod, false)}
                        className="flex items-center justify-center gap-1.5 bg-gradient-to-r from-brand-forest to-emerald-900 text-white py-2.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition-all border border-brand-gold/30 shadow-md"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-brand-gold" />
                        <span>Add ₹{totalPrice}</span>
                      </button>

                      <a
                        href={getWhatsAppUrlForProduct(prod)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 bg-[#25D366] text-white py-2.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider hover:bg-[#20ba59] transition-all shadow-md"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-white" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Quick View Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-xl w-full bg-brand-dark rounded-3xl p-6 border border-brand-gold/40 shadow-luxury max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-black/50">
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    fill
                    className="object-cover"
                  />
                  {selectedProduct.badge && (
                    <span className="absolute top-3 left-3 bg-brand-gold text-brand-forest font-heading font-extrabold text-xs uppercase tracking-widest px-3 py-1 rounded-lg">
                      {selectedProduct.badge}
                    </span>
                  )}
                </div>

                <div>
                  <span className="text-[10px] font-heading font-black uppercase tracking-widest text-brand-gold bg-brand-forest/40 px-2.5 py-1 rounded-full border border-brand-gold/30">
                    {selectedProduct.category.toUpperCase()} VARIETY
                  </span>
                  <h3 className="font-heading font-black text-xl text-white mt-2">
                    {isMr ? selectedProduct.nameMr || selectedProduct.name : selectedProduct.name}
                  </h3>
                  <p className="font-body text-xs text-white/70 mt-2 leading-relaxed">
                    {isMr ? selectedProduct.descriptionMr || selectedProduct.description : selectedProduct.description}
                  </p>

                  <div className="my-4 p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white/80 space-y-1.5">
                    <div><strong className="text-brand-gold">Weight Range:</strong> {selectedProduct.weight}</div>
                    <div><strong className="text-brand-gold">Quality Spec:</strong> {selectedProduct.qualityInfo}</div>
                    <div><strong className="text-brand-gold">Delivery Timeline:</strong> {selectedProduct.deliveryTime}</div>
                  </div>

                  <div className="flex items-center justify-between my-4">
                    <div>
                      <span className="text-[10px] text-white/40 block uppercase font-bold">Price per item</span>
                      <span className="font-heading font-black text-2xl text-brand-gold">
                        ₹{selectedProduct.price}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 bg-black/60 p-1.5 rounded-xl border border-white/15">
                      <button
                        onClick={() => handleQuantityChange(selectedProduct.id, -1)}
                        className="p-1 rounded-lg hover:bg-white/10 text-white/70 hover:text-white"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-heading font-extrabold text-sm text-white px-2">
                        {getQty(selectedProduct.id)}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(selectedProduct.id, 1)}
                        className="p-1 rounded-lg hover:bg-white/10 text-white text-brand-gold"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct, false);
                        setSelectedProduct(null);
                      }}
                      className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-forest to-emerald-900 text-white py-3 rounded-xl font-heading font-extrabold text-xs uppercase shadow-md border border-brand-gold/30"
                    >
                      <ShoppingBag className="w-4 h-4 text-brand-gold" />
                      <span>Add to Cart</span>
                    </button>

                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct, true);
                        setSelectedProduct(null);
                      }}
                      className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-gold via-yellow-400 to-amber-500 text-brand-forest py-3 rounded-xl font-heading font-black text-xs uppercase shadow-gold-glow hover:scale-[1.02] transition-transform"
                    >
                      <Zap className="w-4 h-4 fill-brand-forest" />
                      <span>Buy Now</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Banner & Catalog Link */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-gold/20 text-brand-gold flex items-center justify-center border border-brand-gold/30 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-sm text-white">
                {isMr ? 'नंदुरबार आणि धडगाव परिसर मोफत होम डिलिव्हरी' : 'Nandurbar & Dhadgaon Express Dispatch'}
              </h4>
              <p className="text-[11px] text-white/50">
                {isMr ? '१००% मोकळ्या वातावरणातील शुद्ध गावरान पक्षी' : '100% authentic free-range heritage birds with temperature-controlled transport'}
              </p>
            </div>
          </div>

          <a
            href="#catalog"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-brand-gold px-5 py-2.5 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider border border-white/15 transition-all"
          >
            <span>{isMr ? 'पूर्ण कॅटलॉग पहा' : 'View Full Catalog'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
