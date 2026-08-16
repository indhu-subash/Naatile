import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Mail, MessageCircle, Phone, Truck } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const faqs = [
  { q: 'How long does delivery take?', a: 'Orders are dispatched within 24 hours. Within Kerala, delivery is typically 2–3 days; pan-India 4–6 days.' },
  { q: 'Is delivery really free above ₹799?', a: 'Yes — any order above ₹799 ships free across Kerala. A flat ₹49 fee applies below that. Pan-India shipping is calculated at checkout.' },
  { q: 'How fresh are the products?', a: 'Snacks and sweets are packed to order and shipped within 24 hours. Pickles and spice powders carry a best-before date on the label.' },
  { q: 'What is the return policy?', a: 'Because our products are food items, we accept returns only for damaged or incorrect items. Report within 48 hours of delivery and we’ll make it right.' },
  { q: 'Can I customise a gift box?', a: 'Absolutely — use the Build a Box page to pick the size, products, occasion and a gift message.' },
];

export default function Help() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="container-x py-12">
      <SectionHeading eyebrow="We’re here to help" title={<>Help & FAQs</>} subtitle="Quick answers to the things Malayalis ask us most." />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-2">
          {faqs.map((f, i) => (
            <div key={i} className="overflow-hidden rounded-2xl bg-white shadow-card">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-medium text-forest">{f.q}</span>
                <ChevronDown className={'h-4 w-4 shrink-0 text-charcoal/50 transition ' + (open === i ? 'rotate-180' : '')} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-4 text-sm text-charcoal/70">{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>

        <aside className="space-y-3">
          <div className="rounded-3xl bg-forest p-6 text-cream">
            <h3 className="font-serif text-lg">Talk to us</h3>
            <div className="mt-4 space-y-3 text-sm">
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold-200" /> +91 98765 43210</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold-200" /> hello@naatile.in</p>
              <p className="flex items-center gap-2"><MessageCircle className="h-4 w-4 text-gold-200" /> WhatsApp 9am–9pm</p>
              <p className="flex items-center gap-2"><Truck className="h-4 w-4 text-gold-200" /> Track orders in your account</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
