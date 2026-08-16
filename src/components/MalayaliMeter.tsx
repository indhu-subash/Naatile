import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { formatPrice } from '@/utils/format';
import type { Product } from '@/types';

const bands = [
  {
    min: 0,
    max: 30,
    label: 'Just curious',
    blurb: 'Easy, crowd-pleasing Kerala bites to start with.',
    ids: [1, 9, 15, 16],
  },
  {
    min: 31,
    max: 70,
    label: 'Getting in the mood',
    blurb: 'Achappam, murukku and the proper tea-time line-up.',
    ids: [6, 8, 5, 2],
  },
  {
    min: 71,
    max: 100,
    label: 'Amme, chaaya evide?',
    blurb: 'Full Malayali mode — halwa, upperi, pickles and chakka.',
    ids: [2, 3, 4, 7],
  },
];

function bandFor(value: number) {
  return bands.find((b) => value >= b.min && value <= b.max) ?? bands[0];
}

export default function MalayaliMeter() {
  const [value, setValue] = useState(45);
  const band = bandFor(value);
  const picks: Product[] = useMemo(
    () => band.ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[],
    [band]
  );

  const hue = Math.min(100, value);

  return (
    <div className="rounded-3xl bg-gradient-to-br from-forest-700 to-forest-600 p-6 text-cream sm:p-8">
      <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div>
          <p className="eyebrow text-gold-200">The Malayali Meter</p>
          <h3 className="mt-2 font-serif text-2xl text-cream sm:text-3xl">
            How Malayali is your snack mood today?
          </h3>

          <div className="mt-6">
            <div className="flex items-center justify-between text-xs text-cream/60">
              <span>1 · Just curious</span>
              <motion.span
                key={band.label}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-semibold text-gold-200"
              >
                {band.label}
              </motion.span>
              <span>100 · Amme, chaaya evide?</span>
            </div>

            <input
              type="range"
              min={1}
              max={100}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="mt-3 w-full accent-gold"
              style={{
                background: `linear-gradient(to right, #C99535 ${hue}%, rgba(255,248,236,0.15) ${hue}%)`,
                height: '6px',
                borderRadius: '9999px',
                appearance: 'none',
              }}
            />
            <div className="mt-2 text-right text-3xl font-semibold text-gold-200 tabular-nums">
              {value}
            </div>
            <p className="mt-2 text-sm text-cream/70">{band.blurb}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {picks.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/product/${p.id}`}
                className="group block overflow-hidden rounded-2xl bg-cream/10 p-2 ring-1 ring-cream/10 transition hover:bg-cream/15"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="aspect-square w-full rounded-xl object-cover"
                />
                <p className="mt-2 truncate text-xs font-medium text-cream">{p.name}</p>
                <p className="text-xs text-gold-200">{formatPrice(p.price)}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
