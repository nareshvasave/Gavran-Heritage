'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { enterpriseTranslations } from '@/data/enterpriseTranslations';
import { useProductStore } from '@/utils/productStore';
import { Product, CategoryType } from '@/types/commerce';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, MessageCircle, Star, Search, Filter, Check, X, ShieldCheck, Heart, Eye } from 'lucide-react';

export const ProductCatalog: React.FC = () => {
  const { language } = useLanguage();
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const { products } = useProductStore();
  const t = enterpriseTranslations[language].catalog;

  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = [
    { id: 'all', label: language === 'en' ? 'All Products' : 'सर्व (All)' },
    { id: 'live', label: language === 'en' ? 'Live Hens (1.0 - 2.0 kg)' : 'जिवंत कोंबडी (१.० - २.० किलो)' },
    { id: 'eggs', label: language === 'en' ? 'Organic Country Eggs' : 'सेंद्रिय गावरान अंडी' },
  ] as const;

  const filteredProducts = products.filter((prod) => {
    const matchesCategory = activeCategory === 'all' || prod.category === activeCategory;
    const nameToSearch = language === 'en' ? prod.name : prod.nameMr;
    const matchesSearch = nameToSearch.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = prod.price <= maxPrice;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const getWhatsAppUrlForProduct = (prod: Product) => {
    const name = language === 'en' ? prod.name : prod.nameMr;
    const text = `Hi Gavran Heritage Poultry, I want to order:\n• Product: ${name}\n• Weight: ${prod.weight}\n• Price: ₹${prod.price}\n\nPlease confirm delivery availability.`;
    return `https://wa.me/919420272066?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="catalog" className="py-24 relative bg-brand-ivory dark:bg-brand-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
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

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as CategoryType)}
                className={`px-5 py-2.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-brand-forest text-brand-gold shadow-luxury-hover border-2 border-brand-gold scale-105'
                    : 'bg-white dark:bg-brand-dark text-neutral-700 dark:text-neutral-300 border border-brand-forest/10 hover:border-brand-gold'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white dark:bg-brand-dark p-4 rounded-2xl border border-brand-forest/10 dark:border-brand-mint/20 shadow-sm mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:max-w-md">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter products by keyword..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-brand-ivory dark:bg-brand-deep text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-brand-gold"
            />
          </div>

          <div className="flex items-center gap-4 text-xs font-heading font-bold text-neutral-600 dark:text-neutral-300 w-full md:w-auto justify-between md:justify-end">
            <span>Filter Max Price: ₹{maxPrice}</span>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-brand-gold cursor-pointer"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((prod) => {
              const isWishlisted = wishlist.includes(prod.id);
              const title = language === 'en' ? prod.name : prod.nameMr;
              const desc = language === 'en' ? prod.description : prod.descriptionMr;

              return (
                <motion.div
                  key={prod.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white dark:bg-brand-dark rounded-3xl overflow-hidden border border-brand-forest/10 dark:border-brand-mint/20 shadow-luxury hover:border-brand-gold transition-all duration-300 flex flex-col group"
                >
                  {/* Image Header */}
                  <div className="relative h-60 w-full overflow-hidden bg-neutral-100 dark:bg-brand-deep">
                    <Image
                      src={prod.image}
                      alt={title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Badge */}
                    {prod.badge && (
                      <span className="absolute top-4 left-4 bg-brand-gold text-brand-forest font-heading font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-luxury">
                        {prod.badge}
                      </span>
                    )}

                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(prod.id)}
                      className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-all ${
                        isWishlisted ? 'bg-rose-500 text-white' : 'bg-black/40 text-white hover:text-rose-400'
                      }`}
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>

                    {/* Quick Inspect Button */}
                    <button
                      onClick={() => setSelectedProduct(prod)}
                      className="absolute bottom-4 left-4 right-4 py-2.5 rounded-xl bg-black/60 backdrop-blur-md text-white font-heading font-bold text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2 hover:bg-brand-forest"
                    >
                      <Eye className="w-4 h-4 text-brand-gold" />
                      <span>{t.quickView}</span>
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Rating & Weight */}
                      <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                        <div className="flex items-center gap-1 text-brand-gold font-bold">
                          <Star className="w-3.5 h-3.5 fill-brand-gold" />
                          <span>{prod.rating}</span>
                          <span className="text-neutral-400 font-normal">({prod.reviewsCount})</span>
                        </div>
                        <span className="font-heading font-semibold text-brand-mint">{prod.weight}</span>
                      </div>

                      <h3 className="font-heading font-extrabold text-lg text-brand-forest dark:text-white mb-2 line-clamp-1">
                        {title}
                      </h3>
                      <p className="font-body text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2 leading-relaxed mb-4">
                        {desc}
                      </p>
                    </div>

                    <div>
                      {/* Price & Stock */}
                      <div className="flex items-baseline justify-between mb-4 pb-4 border-b border-neutral-100 dark:border-neutral-800">
                        <div className="flex items-baseline gap-2">
                          <span className="font-heading font-black text-2xl text-brand-forest dark:text-brand-gold">
                            ₹{prod.price}
                          </span>
                          {prod.originalPrice && (
                            <span className="font-body text-xs text-neutral-400 line-through">
                              ₹{prod.originalPrice}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          {t.stockIn}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => addToCart(prod)}
                          className="flex items-center justify-center gap-1.5 bg-brand-forest text-white py-3 rounded-xl font-heading font-bold text-xs uppercase tracking-wider hover:bg-brand-dark transition-colors shadow-sm"
                        >
                          <ShoppingBag className="w-4 h-4 text-brand-gold" />
                          <span>{t.addToCart}</span>
                        </button>

                        <a
                          href={getWhatsAppUrlForProduct(prod)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 bg-[#25D366] text-white py-3 rounded-xl font-heading font-bold text-xs uppercase tracking-wider hover:brightness-105 transition-all shadow-sm"
                        >
                          <MessageCircle className="w-4 h-4 text-white" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Quick View Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-2xl w-full bg-white dark:bg-brand-dark rounded-3xl p-6 sm:p-8 border border-brand-gold/30 shadow-luxury max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative h-64 w-full rounded-2xl overflow-hidden">
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <span className="text-[10px] font-heading font-extrabold uppercase tracking-widest text-brand-gold bg-brand-forest/10 px-2.5 py-1 rounded-full">
                    {selectedProduct.category.toUpperCase()}
                  </span>
                  <h3 className="font-heading font-extrabold text-xl text-brand-forest dark:text-white mt-2">
                    {language === 'en' ? selectedProduct.name : selectedProduct.nameMr}
                  </h3>
                  <p className="font-body text-xs text-neutral-600 dark:text-neutral-300 mt-2">
                    {language === 'en' ? selectedProduct.description : selectedProduct.descriptionMr}
                  </p>

                  <div className="my-4 pt-3 border-t border-neutral-200 dark:border-neutral-800 text-xs space-y-1">
                    <div><strong>Weight Class:</strong> {selectedProduct.weight}</div>
                    <div><strong>Quality Spec:</strong> {selectedProduct.qualityInfo}</div>
                    <div><strong>Delivery Speed:</strong> {selectedProduct.deliveryTime}</div>
                  </div>

                  <div className="font-heading font-black text-2xl text-brand-forest dark:text-brand-gold mb-4">
                    ₹{selectedProduct.price}
                  </div>

                  <div className="space-y-2">
                    <button
                      onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
                      className="w-full flex items-center justify-center gap-2 bg-brand-forest text-white py-3 rounded-xl font-heading font-bold text-xs uppercase"
                    >
                      <ShoppingBag className="w-4 h-4 text-brand-gold" />
                      Add to Shopping Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
