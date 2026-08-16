/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { CartItem } from '@/store/types';

interface CartCtx {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  remove: (id: number, weight: string) => void;
  updateQty: (id: number, weight: string, quantity: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>('naatile_cart', []);
  const [isOpen, setOpen] = useState(false);

  const add = useCallback(
    (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((p) => p.id === item.id && p.weight === item.weight);
        if (existing) {
          return prev.map((p) =>
            p.id === item.id && p.weight === item.weight
              ? { ...p, quantity: p.quantity + quantity }
              : p
          );
        }
        return [...prev, { ...item, quantity }];
      });
      setOpen(true);
    },
    [setItems]
  );

  const remove = useCallback(
    (id: number, weight: string) => {
      setItems((prev) => prev.filter((p) => !(p.id === id && p.weight === weight)));
    },
    [setItems]
  );

  const updateQty = useCallback(
    (id: number, weight: string, quantity: number) => {
      setItems((prev) =>
        quantity <= 0
          ? prev.filter((p) => !(p.id === id && p.weight === weight))
          : prev.map((p) =>
              p.id === id && p.weight === weight ? { ...p, quantity } : p
            )
      );
    },
    [setItems]
  );

  const clear = useCallback(() => setItems([]), [setItems]);

  const count = useMemo(() => items.reduce((s, i) => s + i.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((s, i) => s + i.price * i.quantity, 0), [items]);

  const value: CartCtx = {
    items,
    isOpen,
    open: () => setOpen(true),
    close: () => setOpen(false),
    add,
    remove,
    updateQty,
    clear,
    count,
    subtotal,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
