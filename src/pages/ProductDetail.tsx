import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { getProductById, products } from '@/data/products';
import { useCart } from '@/store/CartContext';
import { useWishlist } from '@/store/WishlistContext';
import { useRecentlyViewed } from '@/store/RecentlyViewedContext';
import { useToast } from '@/store/ToastContext';
import { classNames, discountPercent, formatPrice } from '@/utils/format';
import StarRating from '@/components/StarRating';
import { VegPill } from '@/components/VegBadge';
import ProductGrid from '@/components/ProductGrid';
import SectionHeading from '@/components/SectionHeading';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = id ? getProductById(Number(id)) : undefined;

  const { add } = useCart();
  const { toggle, has } = useWishlist();
  const { track } = useRecentlyViewed();
  const { notify } = useToast();

  const [weight, setWeight] = useState(product?.weights[0] ?? '');
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    if (product) {
      track(product.id);
      setWeight(product.weights[0]);
      setQty(1);
      setActiveImg(0);
      window.scrollTo({ top: 0 });
    }
  }, [product, track]);

  if (!product) {
    return (
      <div className="container-x py-24 text-center">
        <p className="font-serif text-2xl text-forest">Product not found.</p>
        <Link to="/shop" className="btn-primary mt-5">
          Back to shop
        </Link>
      </div>
    );
  }

  const isWishlisted = has(product.id);
  const discount = discountPercent(product.price, product.originalPrice);
  const out = product.stock <= 0;
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    if (out) return;
    add({ id: product.id, name: product.name, image: product.image, price: product.price, weight }, qty);
    notify(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    if (out) return;
    add({ id: product.id, name: product.name, image: product.image, price: product.price, weight }, qty);
    navigate('/checkout');
  };

  return (
    <div className="container-x py-8">
      <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm text-charcoal/60 hover:text-forest">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {/* gallery */}
        <div className="flex flex-col gap-3">
          <motion.div
            key={activeImg}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
            className="aspect-square overflow-hidden rounded-3xl bg-beige shadow-card"
          >
            <img
              src={product.gallery[activeImg] ?? product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </motion.div>
          {product.gallery.length > 1 && (
            <div className="flex gap-2">
              {product.gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={classNames(
                    'h-20 w-20 overflow-hidden rounded-xl ring-2 transition',
                    i === activeImg ? 'ring-forest' : 'ring-transparent hover:ring-forest/30'
                  )}
                >
                  <img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* info */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-xs font-medium text-gold-600">
              <MapPin className="h-3.5 w-3.5" /> {product.origin}, Kerala
            </span>
            <VegPill veg={product.veg} />
            {product.isNew && (
              <span className="chip bg-forest text-cream">New</span>
            )}
          </div>

          <h1 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">{product.name}</h1>
          <p className="mt-1 text-base text-charcoal/50">{product.malayalamName}</p>

          <div className="mt-4">
            <StarRating rating={product.rating} reviews={product.reviews} size="md" />
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-forest">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-base text-charcoal/40 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="chip bg-gold text-forest-700">Save {discount}%</span>
              </>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-charcoal/70">{product.description}</p>

          {/* weight selector */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Weight</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.weights.map((w) => (
                <button
                  key={w}
                  onClick={() => setWeight(w)}
                  className={classNames(
                    'rounded-full border-2 px-4 py-2 text-sm font-medium transition',
                    weight === w
                      ? 'border-forest bg-forest text-cream'
                      : 'border-beige text-forest hover:border-forest/40'
                  )}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* quantity */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Quantity</p>
            <div className="mt-2 inline-flex items-center rounded-full border border-beige bg-white">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-10 w-10 place-items-center rounded-full text-forest hover:bg-forest/5"
                aria-label="Decrease"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[3ch] text-center text-base font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="grid h-10 w-10 place-items-center rounded-full text-forest hover:bg-forest/5"
                aria-label="Increase"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* actions */}
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={handleAdd} disabled={out} className="btn-primary flex-1 disabled:opacity-50">
              <ShoppingBag className="h-4 w-4" /> Add to Cart
            </button>
            <button onClick={handleBuyNow} disabled={out} className="btn-gold flex-1 disabled:opacity-50">
              Buy Now
            </button>
            <button
              onClick={() => {
                toggle(product.id);
                notify(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
              }}
              aria-label="Wishlist"
              className="grid h-12 w-12 place-items-center rounded-full border-2 border-beige text-brown-400 transition hover:border-brown-300"
            >
              <Heart className={classNames('h-5 w-5', isWishlisted && 'fill-brown-300 text-brown-300')} />
            </button>
          </div>

          {/* trust badges */}
          <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-beige/50 p-4 text-xs text-charcoal/70">
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-forest" /> Made in Kerala ❤️
            </p>
            <p className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-forest" /> Dispatched within 24 hours
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-forest" /> Sourced from local makers
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-forest" /> Free delivery above ₹799
            </p>
          </div>

          {out && (
            <p className="mt-4 rounded-xl bg-charcoal/5 px-4 py-3 text-sm text-charcoal/60">
              Currently out of stock — back soon.
            </p>
          )}
        </div>
      </div>

      {/* info sections */}
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <InfoCard title="About this product">{product.description}</InfoCard>
        <InfoCard title="Ingredients">{product.ingredients}</InfoCard>
        <InfoCard title="Storage instructions">{product.storage}</InfoCard>
        <InfoCard title="Delivery details">
          Usually dispatched within 24 hours. Free delivery across Kerala on orders above ₹799.
          Pan-India shipping available.
        </InfoCard>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-16">
          <SectionHeading align="left" eyebrow="You may also like" title={<>More from {product.category}</>} className="mx-0" />
          <ProductGrid products={related} className="mt-6" />
        </section>
      )}
    </div>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-card">
      <h3 className="font-serif text-lg text-forest">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{children}</p>
    </div>
  );
}
