/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { WishlistCtx } from '@/store/types';

const Ctx = createContext<WishlistCtx | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<number[]>('naatile_wishlist', []);

  const toggle = useCallback(
    (id: number) => {
      setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    },
    [setIds]
  );

  const has = useCallback((id: number) => ids.includes(id), [ids]);
  const remove = useCallback(
    (id: number) => setIds((prev) => prev.filter((x) => x !== id)),
    [setIds]
  );
  const clear = useCallback(() => setIds([]), [setIds]);

  return (
    <Ctx.Provider value={{ ids, toggle, has, remove, clear, count: ids.length }}>
      {children}
    </Ctx.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
