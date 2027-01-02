"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { findCatalogProduct, type KiyoDevProduct } from "@/data/catalog";

export interface CartItem {
  sku: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  detailedItems: Array<CartItem & { product: KiyoDevProduct }>;
  totalItems: number;
  subtotalVnd: number;
  addItem: (sku: string, qty?: number) => void;
  updateQty: (sku: string, qty: number) => void;
  removeItem: (sku: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "kiyodev_cart_v1";
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter(
              (x) =>
                x &&
                typeof x.sku === "string" &&
                typeof x.quantity === "number" &&
                x.quantity > 0 &&
                Boolean(findCatalogProduct(x.sku))
            )
          );
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = (sku: string, qty = 1) => {
    if (!findCatalogProduct(sku)) return;
    const safeQty = Math.max(1, Math.min(99, Math.floor(qty)));
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.sku === sku);
      if (idx === -1) return [...prev, { sku, quantity: safeQty }];
      return prev.map((item, i) =>
        i === idx ? { ...item, quantity: Math.min(99, item.quantity + safeQty) } : item
      );
    });
  };

  const updateQty = (sku: string, qty: number) => {
    const safeQty = Math.floor(qty);
    if (safeQty <= 0) {
      setItems((prev) => prev.filter((i) => i.sku !== sku));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.sku === sku ? { ...i, quantity: Math.min(99, safeQty) } : i))
    );
  };

  const removeItem = (sku: string) => {
    setItems((prev) => prev.filter((i) => i.sku !== sku));
  };

  const clearCart = () => setItems([]);

  const detailedItems = useMemo(
    () =>
      items
        .map((item) => {
          const product = findCatalogProduct(item.sku);
          return product ? { ...item, product } : null;
        })
        .filter((x): x is CartItem & { product: KiyoDevProduct } => Boolean(x)),
    [items]
  );

  const totalItems = useMemo(
    () => detailedItems.reduce((sum, i) => sum + i.quantity, 0),
    [detailedItems]
  );

  const subtotalVnd = useMemo(
    () => detailedItems.reduce((sum, i) => sum + i.product.priceVnd * i.quantity, 0),
    [detailedItems]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        detailedItems,
        totalItems,
        subtotalVnd,
        addItem,
        updateQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
