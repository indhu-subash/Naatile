import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, CreditCard, Banknote, Smartphone, Tag } from 'lucide-react';
import { useCart } from '@/store/CartContext';
import { useToast } from '@/store/ToastContext';
import { formatPrice } from '@/utils/format';
import { classNames } from '@/utils/format';

const FREE_DELIVERY_THRESHOLD = 799;
const DELIVERY_FEE = 49;
const PROMO_CODE = 'NAATILE10';
const PROMO_DISCOUNT = 0.1;

const keralaDistricts = [
  'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam',
  'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad', 'Malappuram', 'Kozhikode',
  'Wayanad', 'Kannur', 'Kasargod',
];

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const { notify } = useToast();

  const [promo, setPromo] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(false);
  const [payment, setPayment] = useState<'upi' | 'card' | 'cod'>('upi');
  const [placed, setPlaced] = useState(false);

  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : DELIVERY_FEE;
  const discount = appliedPromo ? Math.round(subtotal * PROMO_DISCOUNT) : 0;
  const total = Math.max(0, subtotal + delivery - discount);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promo.trim().toUpperCase() === PROMO_CODE) {
      setAppliedPromo(true);
      notify('Promo applied — 10% off!');
    } else {
      notify('Invalid promo code');
    }
  };

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clear();
    window.scrollTo({ top: 0 });
  };

  if (placed) {
    return (
      <div className="container-x py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto max-w-lg rounded-3xl bg-white p-10 text-center shadow-card"
        >
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-forest text-cream">
            <Check className="h-10 w-10" />
          </div>
          <h1 className="mt-6 font-serif text-3xl text-forest">Order placed!</h1>
          <p className="mt-3 text-sm text-charcoal/70">
            Namaskaram! Your Kerala goodies are being packed and will be dispatched within 24 hours.
            A confirmation has been sent to your email.
          </p>
          <Link to="/shop" className="btn-primary mt-6">Continue shopping</Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-20 text-center">
        <p className="font-serif text-2xl text-forest">Your cart is empty.</p>
        <Link to="/shop" className="btn-primary mt-5">Browse the shop</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-8">
      <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm text-charcoal/60 hover:text-forest">
        <ArrowLeft className="h-4 w-4" /> Continue shopping
      </Link>
      <h1 className="mt-4 font-serif text-3xl text-forest sm:text-4xl">Checkout</h1>

      <form onSubmit={placeOrder} className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          {/* contact */}
          <Section title="Contact information">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Email" type="email" placeholder="you@email.com" required />
              <Field label="Mobile number" type="tel" placeholder="+91 98765 43210" required />
            </div>
          </Section>

          {/* shipping */}
          <Section title="Shipping address">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Full name" placeholder="Anjali Menon" required />
              <Field label="House / Building" placeholder="Naatile House, River Lane" required />
              <Field label="Street" placeholder="MG Road" required />
              <Field label="City" placeholder="Kochi" required />
              <div>
                <label className="mb-1 block text-xs font-medium text-charcoal/60">District</label>
                <select required className="input-field" defaultValue="">
                  <option value="" disabled>Select district</option>
                  {keralaDistricts.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <Field label="State" placeholder="Kerala" required defaultValue="Kerala" />
              <Field label="PIN code" placeholder="682001" required pattern="[0-9]{6}" />
            </div>
          </Section>

          {/* payment */}
          <Section title="Payment method">
            <div className="grid gap-3 sm:grid-cols-3">
              <PaymentOption id="upi" active={payment === 'upi'} onClick={() => setPayment('upi')} icon={Smartphone} label="UPI" sub="GPay · PhonePe · Paytm" />
              <PaymentOption id="card" active={payment === 'card'} onClick={() => setPayment('card')} icon={CreditCard} label="Card" sub="Debit / Credit" />
              <PaymentOption id="cod" active={payment === 'cod'} onClick={() => setPayment('cod')} icon={Banknote} label="Cash on Delivery" sub="Pay at door" />
            </div>
          </Section>
        </div>

        {/* summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl bg-white p-6 shadow-card">
            <h2 className="font-serif text-lg text-forest">Order summary</h2>
            <div className="mt-4 max-h-64 space-y-3 overflow-y-auto">
              {items.map((i) => (
                <div key={`${i.id}-${i.weight}`} className="flex gap-3">
                  <img src={i.image} alt={i.name} className="h-14 w-14 rounded-xl object-cover" />
                  <div className="flex-1 text-sm">
                    <p className="font-medium text-forest line-clamp-1">{i.name}</p>
                    <p className="text-xs text-charcoal/50">{i.weight} · Qty {i.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold text-forest">{formatPrice(i.price * i.quantity)}</span>
                </div>
              ))}
            </div>

            {/* promo */}
            <form onSubmit={applyPromo} className="mt-5 border-t border-beige pt-4">
              <label className="mb-1 block text-xs font-medium text-charcoal/60">Promo code</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                  <input
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder="NAATILE10"
                    disabled={appliedPromo}
                    className="input-field pl-9"
                  />
                </div>
                <button type="submit" disabled={appliedPromo} className="btn-outline px-4 disabled:opacity-50">
                  {appliedPromo ? 'Applied' : 'Apply'}
                </button>
              </div>
              {appliedPromo && (
                <p className="mt-1 text-xs text-forest">10% discount applied 🎉</p>
              )}
            </form>

            <div className="mt-5 space-y-1.5 border-t border-beige pt-4 text-sm">
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              <Row label="Delivery" value={delivery === 0 ? 'Free' : formatPrice(delivery)} />
              {discount > 0 && <Row label="Discount" value={`- ${formatPrice(discount)}`} />}
              <div className="flex justify-between border-t border-beige pt-2 text-base font-semibold text-forest">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button type="submit" className="btn-primary mt-5 w-full">
              Place order · {formatPrice(total)}
            </button>
            <p className="mt-3 text-center text-xs text-charcoal/40">
              By placing your order you agree to Naatile’s terms.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-card">
      <h2 className="font-serif text-lg text-forest">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, ...rest } = props;
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-charcoal/60">{label}</label>
      <input className="input-field" {...rest} />
    </div>
  );
}

function PaymentOption({
  active, onClick, icon: Icon, label, sub,
}: { active: boolean; onClick: () => void; icon: typeof CreditCard; label: string; sub: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={classNames(
        'rounded-2xl border-2 p-4 text-left transition',
        active ? 'border-forest bg-forest/5' : 'border-beige hover:border-forest/40'
      )}
    >
      <Icon className={classNames('h-5 w-5', active ? 'text-forest' : 'text-charcoal/50')} />
      <p className="mt-2 text-sm font-semibold text-forest">{label}</p>
      <p className="text-xs text-charcoal/50">{sub}</p>
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-charcoal/70">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
