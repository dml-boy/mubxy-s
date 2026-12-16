"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { SupportItem } from "@/data/portfolio";

export type Currency = "USD" | "NGN";

export interface CartEntry {
  id: string;
  title: string;
  priceUsd: number;
  priceNgn: number;
  quantity: number;
}

interface CartContextValue {
  items: CartEntry[];
  currency: Currency;
  setCurrency: (c: Currency) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: Pick<SupportItem, "id" | "title" | "priceUsd" | "priceNgn">) => void;
  addCustomTip: (amountUsd: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalCount: number;
  totalUsd: number;
  totalNgn: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [drawerOpen, setDrawerOpen] = useState(false);

  function addItem(
    item: Pick<SupportItem, "id" | "title" | "priceUsd" | "priceNgn">,
  ) {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setDrawerOpen(true);
  }

  function addCustomTip(amountUsd: number) {
    if (!Number.isFinite(amountUsd) || amountUsd <= 0) return;
    const roundedUsd = Math.round(amountUsd * 100) / 100;
    const approxNgn = Math.round(roundedUsd * 1500);
    const id = `custom-tip-${roundedUsd}`;

    addItem({
      id,
      title: `Direct Support ($${roundedUsd})`,
      priceUsd: roundedUsd,
      priceNgn: approxNgn,
    });
  }

  function updateQuantity(id: string, delta: number) {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((entry) => entry.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalUsd = items.reduce(
    (sum, entry) => sum + entry.priceUsd * entry.quantity,
    0,
  );
  const totalNgn = items.reduce(
    (sum, entry) => sum + entry.priceNgn * entry.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        currency,
        setCurrency,
        drawerOpen,
        setDrawerOpen,
        addItem,
        addCustomTip,
        updateQuantity,
        removeItem,
        clearCart,
        totalCount,
        totalUsd,
        totalNgn,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
