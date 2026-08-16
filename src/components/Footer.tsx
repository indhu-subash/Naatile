import { useState } from 'react';
import { Link } from 'react-router-dom';
// framer-motion not used here
import { Facebook, Instagram, Leaf, MessageCircle, Send } from 'lucide-react';
import { useToast } from '@/store/ToastContext';

const shopLinks = [
  { label: 'Snacks', to: '/category/snacks' },
  { label: 'Sweets', to: '/category/sweets' },
  { label: 'Pickles', to: '/category/pickles' },
  { label: 'Spices', to: '/category/spices' },
  { label: 'Gift Boxes', to: '/category/gift-boxes' },
];
const helpLinks = [
  { label: 'Contact', to: '/help' },
  { label: 'Shipping', to: '/help' },
  { label: 'Returns', to: '/help' },
  { label: 'FAQs', to: '/help' },
];
const aboutLinks = [
  { label: 'Our Story', to: '/our-story' },
  { label: 'Our Makers', to: '/our-story#makers' },
  { label: 'Careers', to: '/our-story' },
];

function Column({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <h4 className="font-serif text-base text-gold-200">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-sm text-cream/70 transition hover:text-cream">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { notify } = useToast();
  const [email, setEmail] = useState('');

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    notify('Subscribed! Kerala goodness incoming.');
    setEmail('');
  };

  return (
    <footer className="mt-20 bg-forest-700 text-cream">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-cream/10 font-serif text-lg text-gold-200">
                ന
              </span>
              <span className="font-serif text-2xl">Naatile</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-cream/70">
              A little piece of Kerala, delivered home. Authentic snacks, sweets and homemade
              flavours from local Kerala makers.
            </p>
            <div className="mt-5 flex gap-2">
              {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Social"
                  className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-cream transition hover:bg-gold hover:text-forest-700"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <Column title="Shop" links={shopLinks} />
          <Column title="Help" links={helpLinks} />
          <Column title="About" links={aboutLinks} />
        </div>

        <div className="mt-12 grid gap-6 rounded-3xl bg-forest-600/60 p-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="flex items-center gap-2 font-serif text-lg text-gold-200">
              <Leaf className="h-4 w-4" /> Kerala goodness in your inbox.
            </p>
            <p className="mt-1 text-sm text-cream/60">
              New launches, maker stories and Onam specials — once a fortnight.
            </p>
          </div>
          <form onSubmit={subscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full rounded-full border border-cream/20 bg-forest-700/60 px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
            />
            <button type="submit" className="btn-gold shrink-0">
              <Send className="h-4 w-4" /> Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/50 sm:flex-row">
          <p>© 2026 Naatile. Made with ❤️ in Kerala.</p>
          <p>Palakkad · Kozhikode · Thrissur · Alappuzha · Wayanad</p>
        </div>
      </div>
    </footer>
  );
}
