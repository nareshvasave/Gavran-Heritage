'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '@/types/commerce';
import { useAuth } from '@/context/AuthContext';
import { syncCartToFirestore, getCartFromFirestore, syncWishlistToFirestore, getWishlistFromFirestore } from '@/lib/client/firebaseOrders';

interface CartContextType {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  deliverySlot: string;
  setDeliverySlot: (slot: string) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  totalPrice: number;
  totalItems: number;
  generateWhatsAppCartUrl: () => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { customer } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [deliverySlot, setDeliverySlot] = useState('Morning Slot (7:00 AM - 10:00 AM)');
  const [hasSynced, setHasSynced] = useState(false);

  // 1. Load from localStorage first, then sync from Firestore if logged in
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('gavran_cart');
      const savedWishlist = localStorage.getItem('gavran_wishlist');
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (err) {
      console.error('Failed to load local cart state', err);
    }
  }, []);

  // 2. Sync cart from Firestore when customer logs in
  useEffect(() => {
    if (customer?.phone && !hasSynced) {
      getCartFromFirestore(customer.phone).then((firestoreCart) => {
        if (firestoreCart && firestoreCart.length > 0) {
          setCart(firestoreCart);
        }
      });
      getWishlistFromFirestore(customer.phone).then((firestoreWishlist) => {
        if (firestoreWishlist && firestoreWishlist.length > 0) {
          setWishlist(firestoreWishlist);
        }
      });
      setHasSynced(true);
    }
  }, [customer, hasSynced]);

  // 3. Save to localStorage & Firestore on cart/wishlist change
  useEffect(() => {
    try {
      localStorage.setItem('gavran_cart', JSON.stringify(cart));
      localStorage.setItem('gavran_wishlist', JSON.stringify(wishlist));
    } catch (err) {
      console.error('Failed to save cart state', err);
    }

    // Sync to Firestore if logged in
    if (customer?.phone) {
      syncCartToFirestore(customer.phone, cart);
      syncWishlistToFirestore(customer.phone, wishlist);
    }
  }, [cart, wishlist, customer]);

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, quantity }];
      }
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const generateWhatsAppCartUrl = () => {
    const BUSINESS_NUMBER = '919420272066';
    if (cart.length === 0) {
      return `https://wa.me/${BUSINESS_NUMBER}?text=${encodeURIComponent('Hi Gavran Heritage Poultry, I would like to place an order.')}`;
    }
    let text = `*New Order - Gavran Heritage Poultry*\n\n*Cart Items:*\n`;
    cart.forEach((item, idx) => {
      text += `${idx + 1}. ${item.product.name} x ${item.quantity} = ₹${item.product.price * item.quantity}\n`;
    });
    text += `\n*Subtotal:* ₹${totalPrice}\n*Delivery Slot:* ${deliverySlot}\n\nPlease confirm order processing and payment options.`;
    return `https://wa.me/${BUSINESS_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        isCheckoutOpen,
        deliverySlot,
        setDeliverySlot,
        setIsCartOpen,
        setIsCheckoutOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        totalPrice,
        totalItems,
        generateWhatsAppCartUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
