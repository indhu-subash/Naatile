import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { products, getProductById } from '@/data/products';
import { useWishlist } from '@/store/WishlistContext';
import { useCart } from '@/store/CartContext';
import { useToast } from '@/store/ToastContext';
import { formatPrice } from '@/utils/format';
import StarRating from '@/components/StarRating';
import { VegPill } from '@/components/VegBadge';

export default function Wishlist() {
  const { ids, remove, clear } = useWishlist();
  const { add } = useCart();
  const { notify } = useToast();
  const items = ids.map((id) => getProductById(id)).filter(Boolean) as typeof products;

  return (
    <div className="container-x py-10">
      <div className="flex items-end justify-between">
        <div>
          <p className="eyebrow">Saved for later</p>
          <h1 className="mt-1 font-serif text-3xl text-forest sm:text-4xl">Your Wishlist</h1>
        </div>
        {items.length > 0 && (
          <button onClick={clear} className="text-sm text-charcoal/50 hover:text-brown-400">
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 flex flex-col items-center justify-center rounded-3xl bg-white py-20 text-center shadow-card"
        >
          <div className="grid h-20 w-20 place-items-center rounded-full bg-beige">
            <Heart className="h-8 w-8 text-brown-300" />
          </div>
          <p className="mt-5 font-serif text-2xl text-forest">No favourites yet</p>
          <p className="mt-2 max-w-sm text-sm text-charcoal/60">
            Tap the heart on any product to save it here for later.
          </p>
          <Link to="/shop" className="btn-primary mt-6">
            Discover products <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="card flex gap-4 p-3"
            >
              <Link to={`/product/${p.id}`} className="shrink-0">
                <img src={p.image} alt={p.name} className="h-28 w-28 rounded-2xl object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <Link to={`/product/${p.id}`}>
                    <h3 className="font-serif text-base text-forest line-clamp-2">{p.name}</h3>
                  </Link>
                  <button
                    onClick={() => remove(p.id)}
                    aria-label="Remove"
                    className="text-charcoal/40 hover:text-brown-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-1"><VegPill veg={p.veg} /></div>
                <StarRating rating={p.rating} reviews={p.reviews} className="mt-2" />
                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="font-semibold text-forest">{formatPrice(p.price)}</span>
                  <button
                    onClick={() => {
                      add({ id: p.id, name: p.name, image: p.image, price: p.price, weight: p.weights[0] });
                      notify(`${p.name} moved to cart`);
                      remove(p.id);
                    }}
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> Move to cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
