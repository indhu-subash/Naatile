import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Gift } from 'lucide-react';
import { products } from '@/data/products';
import { useCart } from '@/store/CartContext';
import { useToast } from '@/store/ToastContext';
import { formatPrice } from '@/utils/format';
import type { Product } from '@/types';

const boxSizes = [
  { id: 'small', label: 'Small', count: 4, price: 599 },
  { id: 'medium', label: 'Medium', count: 6, price: 849 },
  { id: 'large', label: 'Large', count: 10, price: 1299 },
];

const occasions = ['Birthday', 'Onam', 'Vishu', 'Housewarming', 'Wedding', 'Just Because'];

const selectable: Product[] = products.filter((p) => p.category !== 'gift-boxes');

export default function GiftBoxBuilder() {
  const [step, setStep] = useState(0);
  const [size, setSize] = useState(boxSizes[1]);
  const [selected, setSelected] = useState<number[]>([]);
  const [occasion, setOccasion] = useState(occasions[1]);
  const [message, setMessage] = useState('');
  const { add } = useCart();
  const { notify } = useToast();

  const toggleProduct = (id: number) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= size.count) return prev;
      return [...prev, id];
    });
  };

  const chosenProducts = useMemo(
    () => selected.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[],
    [selected]
  );

  const steps = ['Box size', 'Pick products', 'Occasion', 'Gift message'];

  const next = () => setStep((s) => Math.min(3, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  const canNext =
    (step === 0) ||
    (step === 1 && selected.length === size.count) ||
    (step === 2) ||
    (step === 3);

  const addToCart = () => {
    add({
      id: 9000 + size.id.charCodeAt(0),
      name: `Custom ${size.label} Kerala Box`,
      image: chosenProducts[0]?.image ?? '',
      price: size.price,
      weight: `${size.count} items`,
    });
    notify('Your custom gift box was added!');
    setStep(0);
    setSelected([]);
    setMessage('');
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
        {/* stepper */}
        <div className="flex items-center gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center gap-2">
              <div
                className={
                  'grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold ' +
                  (i <= step ? 'bg-forest text-cream' : 'bg-beige text-charcoal/40')
                }
              >
                {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </div>
              <span
                className={
                  'hidden text-xs font-medium sm:block ' +
                  (i <= step ? 'text-forest' : 'text-charcoal/40')
                }
              >
                {s}
              </span>
              {i < steps.length - 1 && (
                <div className={'h-px flex-1 ' + (i < step ? 'bg-forest' : 'bg-beige')} />
              )}
            </div>
          ))}
        </div>

        <div className="mt-7">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="size" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <h3 className="font-serif text-xl text-forest">Choose your box size</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {boxSizes.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => {
                        setSize(b);
                        setSelected([]);
                      }}
                      className={
                        'rounded-2xl border-2 p-4 text-left transition ' +
                        (size.id === b.id
                          ? 'border-forest bg-forest/5'
                          : 'border-beige hover:border-forest/40')
                      }
                    >
                      <p className="font-serif text-lg text-forest">{b.label}</p>
                      <p className="text-xs text-charcoal/60">{b.count} products</p>
                      <p className="mt-2 text-sm font-semibold text-gold-600">
                        {formatPrice(b.price)}
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="pick" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl text-forest">Pick your products</h3>
                  <span className="text-sm font-semibold text-forest">
                    {selected.length} / {size.count} selected
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-beige">
                  <motion.div
                    className="h-full bg-gold"
                    animate={{ width: `${(selected.length / size.count) * 100}%` }}
                  />
                </div>
                <div className="mt-4 grid max-h-[360px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
                  {selectable.map((p) => {
                    const checked = selected.includes(p.id);
                    const full = selected.length >= size.count && !checked;
                    return (
                      <button
                        key={p.id}
                        disabled={full}
                        onClick={() => toggleProduct(p.id)}
                        className={
                          'relative overflow-hidden rounded-xl border-2 transition disabled:opacity-40 ' +
                          (checked ? 'border-forest' : 'border-beige hover:border-forest/40')
                        }
                      >
                        <img src={p.image} alt={p.name} className="aspect-square w-full object-cover" />
                        <div className="p-2">
                          <p className="truncate text-[11px] font-medium text-forest">{p.name}</p>
                        </div>
                        {checked && (
                          <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-forest text-cream">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="occ" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <h3 className="font-serif text-xl text-forest">What’s the occasion?</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {occasions.map((o) => (
                    <button
                      key={o}
                      onClick={() => setOccasion(o)}
                      className={
                        'rounded-full border-2 px-4 py-2 text-sm font-medium transition ' +
                        (occasion === o
                          ? 'border-forest bg-forest text-cream'
                          : 'border-beige text-forest hover:border-forest/40')
                      }
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="msg" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <h3 className="font-serif text-xl text-forest">Add a gift message</h3>
                <p className="mt-1 text-sm text-charcoal/60">Printed on a Kerala-themed card.</p>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  maxLength={200}
                  placeholder="Dear Amma, wishing you a very happy Onam…"
                  className="input-field mt-4 resize-none"
                />
                <p className="mt-1 text-right text-xs text-charcoal/40">{message.length}/200</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-7 flex items-center justify-between">
          <button
            onClick={back}
            disabled={step === 0}
            className="btn-ghost disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </button>
          {step < 3 ? (
            <button onClick={next} disabled={!canNext} className="btn-primary disabled:opacity-40">
              Next <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button onClick={addToCart} className="btn-gold">
              <Gift className="h-4 w-4" /> Add Custom Box to Cart
            </button>
          )}
        </div>
      </div>

      {/* live preview */}
      <div className="rounded-3xl bg-gradient-to-br from-beige to-cream p-6 ring-1 ring-black/5">
        <p className="eyebrow">Live preview</p>
        <h3 className="mt-1 font-serif text-xl text-forest">{size.label} Kerala Box</h3>
        <p className="text-sm text-charcoal/60">For {occasion.toLowerCase()}</p>

        <div className="mt-5 grid min-h-[160px] grid-cols-3 gap-2 rounded-2xl bg-white/60 p-3">
          {Array.from({ length: size.count }).map((_, i) => {
            const p = chosenProducts[i];
            return (
              <div
                key={i}
                className="aspect-square overflow-hidden rounded-xl bg-beige"
              >
                {p ? (
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full place-items-center text-xs text-charcoal/30">
                    +
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {message && (
          <div className="mt-4 rounded-2xl bg-white/70 p-4 text-sm italic text-charcoal/70">
            “{message}”
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-beige pt-4">
          <span className="text-sm text-charcoal/60">Box total</span>
          <span className="text-xl font-semibold text-forest">{formatPrice(size.price)}</span>
        </div>
      </div>
    </div>
  );
}
