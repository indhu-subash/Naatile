/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { RECENT_MAX } from '@/store/constants';
import { RecentCtx } from '@/store/types';

const Ctx = createContext<RecentCtx | null>(null);

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<number[]>('naatile_recent', []);

  const track = useCallback(
    (id: number) => {
      setIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, RECENT_MAX));
    },
    [setIds]
  );

  return <Ctx.Provider value={{ ids, track, clear: () => setIds([]) }}>{children}</Ctx.Provider>;
}

export function useRecentlyViewed() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useRecentlyViewed must be used within RecentlyViewedProvider');
  return ctx;
}
