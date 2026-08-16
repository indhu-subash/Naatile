import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useUI } from '@/store/UIContext';
import { products } from '@/data/products';
import { categories } from '@/data/catalog';
import { formatPrice } from '@/utils/format';

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.malayalamName.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  const categoryMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return categories.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 3);
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-charcoal/50 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto mt-20 w-[92%] max-w-2xl overflow-hidden rounded-3xl bg-cream shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-beige px-5 py-4">
              <Search className="h-5 w-5 text-forest" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search banana chips, halwa, pickle…"
                className="flex-1 bg-transparent text-base text-charcoal outline-none placeholder:text-charcoal/40"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="grid h-8 w-8 place-items-center rounded-full text-charcoal/60 hover:bg-forest/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {query && results.length === 0 && categoryMatches.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-charcoal/50">
                  No matches for “{query}”. Try “halwa”, “chips” or “pickle”.
                </p>
              )}

              {!query && (
                <div className="px-3 py-2">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-charcoal/40">
                    Popular
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Banana Chips', 'Halwa', 'Mango Pickle', 'Filter Coffee', 'Gift Box'].map(
                      (t) => (
                        <button
                          key={t}
                          onClick={() => setQuery(t)}
                          className="chip border border-beige bg-white text-charcoal/70 hover:border-forest hover:text-forest"
                        >
                          {t}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {categoryMatches.length > 0 && (
                <div className="mb-2 px-3">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-charcoal/40">
                    Categories
                  </p>
                  {categoryMatches.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/category/${c.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="block rounded-xl px-3 py-2 text-sm text-forest hover:bg-forest/5"
                    >
                      {c.name} <span className="text-charcoal/40">· {c.tagline}</span>
                    </Link>
                  ))}
                </div>
              )}

              {results.length > 0 && (
                <div>
                  <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-charcoal/40">
                    Products
                  </p>
                  {results.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.id}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-white"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-forest">{p.name}</p>
                        <p className="text-xs capitalize text-charcoal/50">
                          {p.category} · {p.origin}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-forest">
                        {formatPrice(p.price)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
