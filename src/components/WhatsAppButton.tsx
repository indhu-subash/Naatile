import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, MessageCircle, Package, ShoppingBag, X } from 'lucide-react';
import { useToast } from '@/store/ToastContext';

const options = [
  { icon: Package, label: 'Track my order', reply: 'Your order is on the way — typical dispatch is within 24 hours.' },
  { icon: ShoppingBag, label: 'Product question', reply: 'Happy to help! Tell us which product you’re curious about.' },
  { icon: Gift, label: 'Gift recommendation', reply: 'Try the Naatile Festive Gift Box — our most-loved hamper.' },
];

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const { notify } = useToast();

  const choose = (reply: string) => {
    notify(reply);
    setOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[80] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-72 overflow-hidden rounded-3xl bg-cream shadow-2xl ring-1 ring-black/5"
          >
            <div className="bg-forest px-5 py-4 text-cream">
              <div className="flex items-center justify-between">
                <p className="font-serif text-base">Namaskaram 👋</p>
                <button onClick={() => setOpen(false)} aria-label="Close">
                  <X className="h-4 w-4 text-cream/70 hover:text-cream" />
                </button>
              </div>
              <p className="mt-1 text-xs text-cream/70">Need help choosing something?</p>
            </div>
            <div className="p-2">
              {options.map((o) => (
                <button
                  key={o.label}
                  onClick={() => choose(o.reply)}
                  className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm text-charcoal transition hover:bg-forest/5"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-100 text-forest">
                    <o.icon className="h-4 w-4" />
                  </span>
                  {o.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        aria-label="Chat with us"
        className="grid h-14 w-14 place-items-center rounded-full bg-forest text-cream shadow-xl ring-4 ring-forest/15"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </div>
  );
}
