/* eslint-disable react-refresh/only-export-components */
import { useMemo } from 'react';
import { Star, X } from 'lucide-react';
import { categories, districts } from '@/data/catalog';
import { classNames } from '@/utils/format';

export interface Filters {
  categories: string[];
  districts: string[];
  priceMax: number;
  minRating: number;
  vegOnly: boolean;
  inStockOnly: boolean;
}

export const defaultFilters: Filters = {
  categories: [],
  districts: [],
  priceMax: 1500,
  minRating: 0,
  vegOnly: false,
  inStockOnly: false,
};

interface Props {
  filters: Filters;
  setFilters: (f: Filters) => void;
  onClose?: () => void;
  className?: string;
}

export default function FilterSidebar({ filters, setFilters, onClose, className }: Props) {
  const toggle = (key: 'categories' | 'districts', value: string) => {
    setFilters({
      ...filters,
      [key]: filters[key].includes(value)
        ? filters[key].filter((x) => x !== value)
        : [...filters[key], value],
    });
  };

  const activeCount = useMemo(
    () =>
      filters.categories.length +
      filters.districts.length +
      (filters.minRating > 0 ? 1 : 0) +
      (filters.vegOnly ? 1 : 0) +
      (filters.inStockOnly ? 1 : 0) +
      (filters.priceMax < 1500 ? 1 : 0),
    [filters]
  );

  return (
    <div className={classNames('rounded-3xl bg-white p-5 shadow-card', className)}>
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-lg text-forest">Filters</h3>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <button
              onClick={() => setFilters(defaultFilters)}
              className="text-xs text-charcoal/50 hover:text-forest"
            >
              Clear all
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="lg:hidden" aria-label="Close filters">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <Group title="Category">
        {categories.map((c) => (
          <Check
            key={c.slug}
            label={c.name}
            checked={filters.categories.includes(c.slug)}
            onChange={() => toggle('categories', c.slug)}
          />
        ))}
      </Group>

      <Group title="District / Origin">
        {districts.map((d) => (
          <Check
            key={d.id}
            label={d.name}
            checked={filters.districts.includes(d.id)}
            onChange={() => toggle('districts', d.id)}
          />
        ))}
      </Group>

      <Group title={`Max price · ₹${filters.priceMax}`}>
        <input
          type="range"
          min={100}
          max={1500}
          step={50}
          value={filters.priceMax}
          onChange={(e) => setFilters({ ...filters, priceMax: Number(e.target.value) })}
          className="w-full accent-forest"
        />
      </Group>

      <Group title="Minimum rating">
        <div className="flex gap-2">
          {[0, 4, 4.5, 4.8].map((r) => (
            <button
              key={r}
              onClick={() => setFilters({ ...filters, minRating: r })}
              className={
                'rounded-full border px-3 py-1.5 text-xs font-medium transition ' +
                (filters.minRating === r
                  ? 'border-forest bg-forest text-cream'
                  : 'border-beige text-forest hover:border-forest/40')
              }
            >
              {r === 0 ? (
                'Any'
              ) : (
                <span className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-gold text-gold" />
                  {r}+
                </span>
              )}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Preferences">
        <Check
          label="Vegetarian only"
          checked={filters.vegOnly}
          onChange={() => setFilters({ ...filters, vegOnly: !filters.vegOnly })}
        />
        <Check
          label="In stock only"
          checked={filters.inStockOnly}
          onChange={() => setFilters({ ...filters, inStockOnly: !filters.inStockOnly })}
        />
      </Group>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 border-t border-beige pt-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-charcoal/50">
        {title}
      </p>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-charcoal/80">
      <span
        className={
          'grid h-4 w-4 place-items-center rounded border transition ' +
          (checked ? 'border-forest bg-forest text-cream' : 'border-charcoal/30 bg-white')
        }
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="h-3 w-3">
            <path d="M2 6l3 3 5-6" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      {label}
    </label>
  );
}
