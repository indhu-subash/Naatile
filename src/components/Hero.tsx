import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Star } from 'lucide-react';
import { products } from '@/data/products';

const heroProducts = [products[0], products[2], products[6], products[16]];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      {/* decorative palm-leaf shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, rotate: -12 }}
          animate={{ opacity: 1, rotate: -12 }}
          transition={{ duration: 1 }}
          className="absolute -right-20 -top-24 h-96 w-96 rounded-full bg-forest-100/60 blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold-100/50 blur-3xl"
        />
        <svg
          className="absolute right-8 top-10 h-40 w-40 text-forest/10"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M50 5C50 5 30 25 30 50s20 45 20 45 20-20 20-45S50 5 50 5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M50 5v90M30 30h40M25 50h50M30 70h40" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="container-x relative grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="chip border border-forest/15 bg-white/70 text-forest backdrop-blur"
          >
            <Leaf className="h-3.5 w-3.5 text-gold-600" />
            Sourced from local Kerala makers
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-5 font-serif text-4xl leading-[1.1] text-forest sm:text-5xl lg:text-6xl text-balance"
          >
            Kerala tastes better when it feels like home.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 max-w-md text-base text-charcoal/70 sm:text-lg"
          >
            Authentic snacks, sweets and homemade flavours sourced from local Kerala makers and
            delivered to your doorstep.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <Link to="/shop" className="btn-primary">
              Shop Naatile <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/gift-boxes" className="btn-outline">
              Explore Gift Boxes
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex items-center gap-5 text-xs text-charcoal/60"
          >
            <span className="flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" /> 4.8 avg · 3,200+ reviews
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Dispatched within 24 hours</span>
          </motion.div>
        </div>

        {/* product composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="relative mx-auto aspect-square max-w-md">
            {/* central plate */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 grid place-items-center"
            >
              <div className="h-64 w-64 rounded-full bg-gradient-to-br from-forest to-forest-600 shadow-2xl sm:h-72 sm:w-72" />
            </motion.div>

            {heroProducts.map((p, i) => {
              const positions = [
                'left-0 top-6',
                'right-0 top-16',
                'left-4 bottom-4',
                'right-6 bottom-0',
              ];
              const sizes = ['h-32 w-32', 'h-36 w-36', 'h-28 w-28', 'h-32 w-32'];
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1, y: [0, i % 2 === 0 ? -12 : 12, 0] }}
                  transition={{
                    opacity: { delay: 0.3 + i * 0.1 },
                    scale: { delay: 0.3 + i * 0.1 },
                    y: { duration: 5 + i, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className={`absolute ${positions[i]} ${sizes[i]} overflow-hidden rounded-3xl shadow-xl ring-4 ring-cream`}
                >
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                </motion.div>
              );
            })}

            {/* gold ring */}
            <div className="absolute inset-8 rounded-full border border-gold/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
