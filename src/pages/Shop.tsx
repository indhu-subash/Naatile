import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { products } from '@/data/products';
import ProductGrid from '@/components/ProductGrid';
import FilterSidebar, { defaultFilters, type Filters } from '@/components/FilterSidebar';
import SectionHeading from '@/components/SectionHeading';
// classNames imported in FilterSidebar; not used here

type Sort = 'recommended' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const sortOptions: { id: Sort; label: string }[] = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'price-asc', label: 'Price: Low → High' },
  { id: 'price-desc', label: 'Price: High → Low' },
  { id: 'rating', label: 'Top Rated' },
  { id: 'newest', label: 'Newest' },
];

export default function Shop() {
  const [params] = useSearchParams();
  const initialCategory = params.get('category') ?? '';

  const [filters, setFilters] = useState<Filters>({
    ...defaultFilters,
    categories: initialCategory ? [initialCategory] : [],
  });
  const [sort, setSort] = useState<Sort>('recommended');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (filters.districts.length && !filters.districts.includes(p.districtId)) return false;
      if (p.price > filters.priceMax) return false;
      if (p.rating < filters.minRating) return false;
      if (filters.vegOnly && !p.veg) return false;
      if (filters.inStockOnly && p.stock <= 0) return false;
      return true;
    });

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list = [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
        break;
      default:
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [filters, sort]);

  return (
    <>
      <div className="border-b border-beige bg-cream">
        <div className="container-x py-10">
          <SectionHeading
            align="left"
            eyebrow="The Naatile shop"
            title={<>All Kerala favourites in one place.</>}
            subtitle="Filter by category, district, price and more — or sort to find your next snack."
            className="mx-0 max-w-2xl"
          />
        </div>
      </div>

      <div className="container-x py-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-charcoal/60">
            <span className="font-semibold text-forest">{filtered.length}</span> products
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="btn-outline px-4 py-2 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </button>
            <label className="hidden items-center gap-2 text-sm text-charcoal/60 sm:flex">
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-full border border-beige bg-white px-4 py-2 text-sm text-forest focus:border-forest focus:outline-none"
              >
                {sortOptions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <FilterSidebar filters={filters} setFilters={setFilters} />
            </div>
          </aside>

          <div>
            {filtered.length > 0 ? (
              <ProductGrid products={filtered} />
            ) : (
              <div className="rounded-3xl bg-white p-12 text-center shadow-card">
                <p className="font-serif text-xl text-forest">No products match those filters.</p>
                <p className="mt-2 text-sm text-charcoal/60">Try clearing a filter or two.</p>
                <button
                  onClick={() => setFilters(defaultFilters)}
                  className="btn-primary mt-5"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* mobile filter drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-charcoal/40 lg:hidden"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 z-[110] w-[85%] max-w-sm overflow-y-auto bg-cream p-4 lg:hidden"
            >
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-serif text-lg text-forest">Filters</h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full text-charcoal/60 hover:bg-forest/5"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                onClose={() => setMobileFiltersOpen(false)}
              />
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="btn-primary mt-5 w-full"
              >
                Show {filtered.length} results
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
