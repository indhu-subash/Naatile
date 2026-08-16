import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types';
import { useCart } from '@/store/CartContext';
import { useWishlist } from '@/store/WishlistContext';
import { useToast } from '@/store/ToastContext';
import { classNames, discountPercent, formatPrice } from '@/utils/format';
import StarRating from './StarRating';
import { VegPill } from './VegBadge';

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { toggle, has } = useWishlist();
  const { notify } = useToast();
  const [quickView, setQuickView] = useState(false);
  const isWishlisted = has(product.id);
  const discount = discountPercent(product.price, product.originalPrice);
  const out = product.stock <= 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (out) return;
    add({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      weight: product.weights[0],
    });
    notify(`${product.name} added to cart`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
    notify(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group card relative flex flex-col overflow-hidden hover:shadow-cardhover"
    >
      <div className="relative aspect-square overflow-hidden bg-beige">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={classNames(
            'h-full w-full object-cover transition-transform duration-700 group-hover:scale-105',
            out && 'opacity-60'
          )}
        />

        {/* badges */}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {discount > 0 && (
            <span className="chip bg-gold text-forest-700 shadow-sm">-{discount}%</span>
          )}
          {product.isNew && (
            <span className="chip bg-forest text-cream shadow-sm">New</span>
          )}
          {out && (
            <span className="chip bg-charcoal/80 text-cream shadow-sm">Out of stock</span>
          )}
        </div>

        {/* wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-brown-400 shadow-sm backdrop-blur transition hover:bg-white"
        >
          <Heart className={classNames('h-4 w-4', isWishlisted && 'fill-brown-300 text-brown-300')} />
        </button>

        {/* quick actions — desktop hover, mobile always */}
        <div
          className={classNames(
            'absolute inset-x-3 bottom-3 hidden gap-2 sm:flex',
            'translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100'
          )}
        >
          <button
            type="button"
            onMouseEnter={() => setQuickView(true)}
            onMouseLeave={() => setQuickView(false)}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickView((v) => !v);
            }}
            className="flex-1 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-forest shadow-sm backdrop-blur transition hover:bg-white"
          >
            <Eye className="mr-1 inline h-3.5 w-3.5" />
            Quick View
          </button>
          <button
            type="button"
            onClick={handleAdd}
            disabled={out}
            className="flex-1 rounded-full bg-forest px-3 py-2 text-xs font-semibold text-cream shadow-sm transition hover:bg-forest-600 disabled:opacity-50"
          >
            <ShoppingBag className="mr-1 inline h-3.5 w-3.5" />
            Add
          </button>
        </div>

        {/* mobile add button */}
        <button
          type="button"
          onClick={handleAdd}
          disabled={out}
          aria-label="Add to cart"
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-forest text-cream shadow-md transition hover:bg-forest-600 disabled:opacity-50 sm:hidden"
        >
          <ShoppingBag className="h-4 w-4" />
        </button>
      </div>

      {/* quick view popover */}
      {quickView && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="hidden border-t border-beige bg-cream/60 px-4 py-3 text-xs text-charcoal/70 sm:block"
        >
          {product.description.slice(0, 90)}…
        </motion.div>
      )}

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wider text-gold-600">
            {product.origin}
          </span>
          <VegPill veg={product.veg} />
        </div>

        <h3 className="font-serif text-base leading-snug text-forest line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs text-charcoal/50 line-clamp-1">{product.malayalamName}</p>

        <StarRating rating={product.rating} reviews={product.reviews} />

        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold text-forest">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xs text-charcoal/40 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[11px] text-charcoal/40">{product.weights[0]}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
