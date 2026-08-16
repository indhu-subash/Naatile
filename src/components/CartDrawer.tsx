import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useCart } from '@/store/CartContext';
import { formatPrice } from '@/utils/format';

const FREE_DELIVERY_THRESHOLD = 799;
const DELIVERY_FEE = 49;

export default function CartDrawer() {
  const { items, isOpen, close, remove, updateQty, subtotal, count } = useCart();

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-charcoal/40 backdrop-blur-sm"
            onClick={close}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-[95] flex w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-beige px-5 py-4">
              <h2 className="flex items-center gap-2 font-serif text-xl text-forest">
                <ShoppingBag className="h-5 w-5" />
                Your Cart
                {count > 0 && <span className="text-sm text-charcoal/40">({count})</span>}
              </h2>
              <button
                onClick={close}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-full text-charcoal/60 hover:bg-forest/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-beige">
                  <ShoppingBag className="h-8 w-8 text-forest/50" />
                </div>
                <div>
                  <p className="font-serif text-lg text-forest">Your cart is empty</p>
                  <p className="mt-1 text-sm text-charcoal/50">
                    Add some Kerala goodness to get started.
                  </p>
                </div>
                <Link to="/shop" onClick={close} className="btn-primary">
                  Browse the shop
                </Link>
              </div>
            ) : (
              <>
                {/* free delivery progress */}
                <div className="border-b border-beige bg-white px-5 py-3">
                  {remaining > 0 ? (
                    <p className="text-xs text-charcoal/70">
                      Add <span className="font-semibold text-forest">{formatPrice(remaining)}</span>{' '}
                      more to unlock FREE Kerala delivery 🚚
                    </p>
                  ) : (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-forest">
                      <Truck className="h-4 w-4" /> You’ve unlocked free delivery!
                    </p>
                  )}
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-beige">
                    <motion.div
                      className="h-full rounded-full bg-gold"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-3 py-3">
                  {items.map((item) => (
                    <div
                      key={`${item.id}-${item.weight}`}
                      className="flex gap-3 rounded-2xl p-2 transition hover:bg-white"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium leading-snug text-forest line-clamp-2">
                            {item.name}
                          </h3>
                          <button
                            onClick={() => remove(item.id, item.weight)}
                            aria-label="Remove"
                            className="text-charcoal/40 transition hover:text-brown-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-charcoal/50">{item.weight}</p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="inline-flex items-center rounded-full border border-beige bg-white">
                            <button
                              onClick={() => updateQty(item.id, item.weight, item.quantity - 1)}
                              className="grid h-7 w-7 place-items-center rounded-full text-forest hover:bg-forest/5"
                              aria-label="Decrease"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[2ch] text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, item.weight, item.quantity + 1)}
                              className="grid h-7 w-7 place-items-center rounded-full text-forest hover:bg-forest/5"
                              aria-label="Increase"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-forest">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-beige bg-white px-5 py-4">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-charcoal/70">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-charcoal/70">
                      <span>Delivery</span>
                      <span>{delivery === 0 ? 'Free' : formatPrice(delivery)}</span>
                    </div>
                    <div className="flex justify-between border-t border-beige pt-2 text-base font-semibold text-forest">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>
                  <Link to="/checkout" onClick={close} className="btn-primary mt-4 w-full">
                    Proceed to Checkout
                  </Link>
                  <button
                    onClick={close}
                    className="mt-2 w-full text-center text-xs text-charcoal/50 hover:text-forest"
                  >
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
