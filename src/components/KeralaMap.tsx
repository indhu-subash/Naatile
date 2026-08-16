import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { districts } from '@/data/catalog';
import { getProductsByDistrict } from '@/data/products';
import { formatPrice } from '@/utils/format';

export default function KeralaMap() {
  const [active, setActive] = useState<string | null>(null);
  const activeDistrict = districts.find((d) => d.id === active);
  const activeProducts = active ? getProductsByDistrict(active).slice(0, 4) : [];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
      {/* stylized district cards as map */}
      <div className="relative">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {districts.map((d, i) => {
            const isActive = active === d.id;
            return (
              <motion.button
                key={d.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                whileHover={{ y: -4 }}
                onClick={() => setActive(isActive ? null : d.id)}
                className={
                  'group relative overflow-hidden rounded-2xl p-4 text-left transition ring-1 ' +
                  (isActive
                    ? 'bg-forest text-cream ring-forest'
                    : 'bg-white text-forest ring-black/5 hover:ring-forest/30')
                }
              >
                <MapPin
                  className={'h-4 w-4 ' + (isActive ? 'text-gold-200' : 'text-gold-500')}
                />
                <p className="mt-2 font-serif text-base">{d.name}</p>
                <p className={'text-[11px] ' + (isActive ? 'text-cream/70' : 'text-charcoal/50')}>
                  {d.tagline}
                </p>
                <p
                  className={
                    'mt-2 text-[11px] font-semibold ' +
                    (isActive ? 'text-gold-200' : 'text-gold-600')
                  }
                >
                  {d.specialty}
                </p>
              </motion.button>
            );
          })}
        </div>
        <p className="mt-4 text-center text-xs text-charcoal/40">
          Tap a district to see what comes from there.
        </p>
      </div>

      {/* active district detail */}
      <div className="min-h-[280px] rounded-3xl bg-gradient-to-br from-beige to-cream p-6 ring-1 ring-black/5">
        <AnimatePresence mode="wait">
          {activeDistrict ? (
            <motion.div
              key={activeDistrict.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <p className="eyebrow">{activeDistrict.tagline}</p>
              <h3 className="mt-1 font-serif text-2xl text-forest">
                {activeDistrict.name}
              </h3>
              <p className="mt-1 text-sm text-charcoal/60">
                Known for <span className="font-medium text-gold-600">{activeDistrict.specialty}</span>
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {activeProducts.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    className="group flex items-center gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-black/5 transition hover:ring-forest/30"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-forest">{p.name}</p>
                      <p className="text-xs font-semibold text-gold-600">
                        {formatPrice(p.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-full min-h-[240px] flex-col items-center justify-center text-center"
            >
              <div className="text-4xl">📍</div>
              <h3 className="mt-3 font-serif text-xl text-forest">
                Where did your food come from?
              </h3>
              <p className="mt-2 max-w-sm text-sm text-charcoal/60">
                Every Naatile product carries the name of its district. Pick a place on the left to
                meet its flavours.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
