import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '@/store/CartContext';
import { useWishlist } from '@/store/WishlistContext';
import { useUI } from '@/store/UIContext';
import { classNames } from '@/utils/format';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories' },
  { label: 'Gift Boxes', to: '/gift-boxes' },
  { label: 'Our Story', to: '/our-story' },
];

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Naatile home">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-forest font-serif text-lg text-gold-200">
        ന
      </span>
      <span className="font-serif text-2xl font-semibold tracking-tight text-forest">
        Naatile
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { count: cartCount, open: openCart } = useCart();
  const { count: wishCount } = useWishlist();
  const { setSearchOpen, mobileNavOpen, setMobileNavOpen } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname, setMobileNavOpen]);

  const goShop = () => navigate('/shop');

  return (
    <>
      {/* announcement bar */}
      <div className="bg-forest text-cream">
        <p className="container-x py-2 text-center text-xs font-medium tracking-wide">
          🌴 Free delivery across Kerala on orders above ₹799
        </p>
      </div>

      <header
        className={classNames(
          'sticky top-0 z-50 transition-all duration-300',
          scrolled ? 'bg-cream/90 shadow-soft backdrop-blur-md' : 'bg-cream'
        )}
      >
        <nav className="container-x flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              className="grid h-9 w-9 place-items-center rounded-full text-forest hover:bg-forest/5 lg:hidden"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Logo />
          </div>

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    classNames(
                      'link-underline text-sm font-medium transition-colors',
                      isActive ? 'text-forest' : 'text-charcoal/70 hover:text-forest'
                    )
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="grid h-10 w-10 place-items-center rounded-full text-forest transition hover:bg-forest/5"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative grid h-10 w-10 place-items-center rounded-full text-forest transition hover:bg-forest/5"
            >
              <Heart className="h-5 w-5" />
              {wishCount > 0 && (
                <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-forest-700">
                  {wishCount}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              aria-label="Cart"
              className="relative grid h-10 w-10 place-items-center rounded-full text-forest transition hover:bg-forest/5"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-forest px-1 text-[10px] font-bold text-cream"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
            <button
              onClick={goShop}
              aria-label="Account"
              className="hidden h-10 w-10 place-items-center rounded-full text-forest transition hover:bg-forest/5 sm:grid"
            >
              <User className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* mobile drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-charcoal/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileNavOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-[70] flex w-[80%] max-w-xs flex-col bg-cream p-5 lg:hidden"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close menu"
                  className="grid h-9 w-9 place-items-center rounded-full text-forest hover:bg-forest/5"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="mt-6 flex flex-col gap-1">
                {navLinks.map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      className={({ isActive }) =>
                        classNames(
                          'block rounded-2xl px-4 py-3 text-base font-medium transition',
                          isActive
                            ? 'bg-forest text-cream'
                            : 'text-charcoal/80 hover:bg-forest/5'
                        )
                      }
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <Link to="/build-a-box" className="btn-gold mt-6 w-full">
                Build a Gift Box
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
