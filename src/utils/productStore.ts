import { useState, useEffect } from 'react';
import { Product } from '@/types/commerce';
import { products as defaultProducts } from '@/data/products';

const STORAGE_KEY = 'gavran_custom_products';
const EVENT_NAME = 'gavran_products_updated';

export function getStoredProducts(): Product[] {
  if (typeof window === 'undefined') return defaultProducts;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to read products from localStorage:', err);
  }
  return defaultProducts;
}

export function saveStoredProducts(newProducts: Product[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProducts));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: newProducts }));
  } catch (err) {
    console.error('Failed to save products to localStorage:', err);
  }
}

export function addProduct(productData: Omit<Product, 'id'>): Product {
  const current = getStoredProducts();
  const newProduct: Product = {
    ...productData,
    id: `prod-var-${Date.now()}`,
  };
  const updated = [newProduct, ...current];
  saveStoredProducts(updated);
  return newProduct;
}

export function updateProduct(id: string, updatedFields: Partial<Product>): Product[] {
  const current = getStoredProducts();
  const updated = current.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
  saveStoredProducts(updated);
  return updated;
}

export function deleteProduct(id: string): Product[] {
  const current = getStoredProducts();
  const updated = current.filter((p) => p.id !== id);
  saveStoredProducts(updated);
  return updated;
}

export function resetToDefaultProducts(): Product[] {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: defaultProducts }));
  }
  return defaultProducts;
}

export function useProductStore() {
  const [productsList, setProductsList] = useState<Product[]>(getStoredProducts);

  useEffect(() => {
    // Initial fetch on mount to sync client side
    setProductsList(getStoredProducts());

    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<Product[]>;
      if (customEvent.detail) {
        setProductsList(customEvent.detail);
      } else {
        setProductsList(getStoredProducts());
      }
    };

    window.addEventListener(EVENT_NAME, handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener(EVENT_NAME, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return {
    products: productsList,
    addProduct,
    updateProduct,
    deleteProduct,
    resetToDefaultProducts,
  };
}
