import React, { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS, Product } from '../data/products';

export interface InquiryItem {
  productCode: string;
  quantity: number;
  variant?: string;
  notes?: string;
}

interface InquiryContextValue {
  items: InquiryItem[];
  addItem: (productCode: string, quantity?: number, variant?: string) => void;
  removeItem: (productCode: string) => void;
  updateQuantity: (productCode: string, quantity: number) => void;
  clearItems: () => void;
  hasItem: (productCode: string) => boolean;
  totalLines: number;
  lastAddedCode: string | null;
  getProduct: (code: string) => Product | undefined;
}

const STORAGE_KEY = 'adhiarto_export_inquiry_v1';

const InquiryContext = createContext<InquiryContextValue | undefined>(undefined);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const validCodes = new Set(PRODUCTS.map((p) => p.code));
          return parsed.filter(
            (entry: unknown): entry is InquiryItem =>
              typeof entry === 'object' &&
              entry !== null &&
              'productCode' in entry &&
              typeof (entry as InquiryItem).productCode === 'string' &&
              validCodes.has((entry as InquiryItem).productCode)
          );
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [lastAddedCode, setLastAddedCode] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  const addItem = (productCode: string, quantity = 1, variant?: string) => {
    const safeQty = Math.max(1, Math.round(quantity));
    setItems((prev) => {
      const existing = prev.find((i) => i.productCode === productCode);
      if (existing) {
        return prev.map((i) =>
          i.productCode === productCode
            ? {
                ...i,
                quantity: i.quantity + safeQty,
                variant: variant || i.variant,
              }
            : i
        );
      }
      return [...prev, { productCode, quantity: safeQty, variant }];
    });
    setLastAddedCode(productCode);
    setTimeout(() => {
      setLastAddedCode((curr) => (curr === productCode ? null : curr));
    }, 2400);
  };

  const removeItem = (productCode: string) => {
    setItems((prev) => prev.filter((i) => i.productCode !== productCode));
  };

  const updateQuantity = (productCode: string, quantity: number) => {
    const safeQty = Math.max(1, Math.round(quantity) || 1);
    setItems((prev) =>
      prev.map((i) => (i.productCode === productCode ? { ...i, quantity: safeQty } : i))
    );
  };

  const clearItems = () => setItems([]);

  const hasItem = (productCode: string) =>
    items.some((i) => i.productCode === productCode);

  const getProduct = (code: string) => PRODUCTS.find((p) => p.code === code);

  return (
    <InquiryContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearItems,
        hasItem,
        totalLines: items.length,
        lastAddedCode,
        getProduct,
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error('useInquiry must be used within an InquiryProvider');
  }
  return ctx;
}
