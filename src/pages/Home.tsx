import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Hero from '@/components/Hero';
import SectionHeading from '@/components/SectionHeading';
import ProductGrid from '@/components/ProductGrid';
import CategoryCard from '@/components/CategoryCard';
import MoodCard from '@/components/MoodCard';
import MakerCard from '@/components/MakerCard';
import ReviewCard from '@/components/ReviewCard';
import KeralaMap from '@/components/KeralaMap';
import MalayaliMeter from '@/components/MalayaliMeter';
import { categories } from '@/data/catalog';
import { moods } from '@/data/moods';
import { makers } from '@/data/makers';
import { testimonials } from '@/data/reviews';
import { getFeaturedProducts, products } from '@/data/products';

const onamProducts = [1, 2, 12, 4, 17, 18].map((id) => products.find((p) => p.id === id)!).filter(Boolean);

export default function Home() {
  const featured = getFeaturedProducts().slice(0, 8);

  return (
    <>
      <Hero />

      {/* Shop by Mood */}
      <section className="container-x py-16 sm:py-20">
        <SectionHeading
          eyebrow="Shop by mood"
          title={<>What are you craving today?</>}
          subtitle="Tell us your mood — we’ll pick the Kerala snacks that fit it best."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {moods.map((m, i) => (
            <MoodCard key={m.id} mood={m} index={i} />
          ))}
        </div>
      </section>

      {/* Naatile Favourites */}
      <section className="container-x py-12 sm:py-16">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="Naatile Favourites"
            title={<>The classics, done right.</>}
            className="mx-0"
          />
          <Link
            to="/shop"
            className="hidden shrink-0 items-center gap-1 text-sm font-medium text-forest hover:text-gold-600 sm:flex"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ProductGrid products={featured} className="mt-8" />
        <div className="mt-8 text-center sm:hidden">
          <Link to="/shop" className="btn-outline">
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-beige/40 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Browse the shelves"
            title={<>Shop by category</>}
            subtitle="From crispy snacks to slow-cured pickles and hill-grown coffee."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((c, i) => (
              <CategoryCard key={c.slug} category={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Kerala Map */}
      <section className="container-x py-16 sm:py-20">
        <SectionHeading
          eyebrow="Trace your taste"
          title={<>Where did your food come from?</>}
          subtitle="Every product carries its district. Explore the flavours of Kerala, place by place."
        />
        <div className="mt-10">
          <KeralaMap />
        </div>
      </section>

      {/* Malayali Meter */}
      <section className="container-x py-8 sm:py-12">
        <MalayaliMeter />
      </section>

      {/* Onam Special */}
      <section className="container-x py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-4xl bg-gradient-to-br from-forest-700 to-forest p-8 text-cream sm:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <span className="chip bg-gold/20 text-gold-200">
                <Sparkles className="h-3.5 w-3.5" /> Seasonal
              </span>
              <h2 className="mt-4 font-serif text-3xl text-cream sm:text-4xl text-balance">
                Onam Sadya isn’t the only thing worth waiting for.
              </h2>
              <p className="mt-3 max-w-md text-sm text-cream/70 sm:text-base">
                The Onam collection brings the snacks, sweets and pickles of the festival to your
                doorstep — wherever home is now.
              </p>
              <Link to="/category/gift-boxes" className="btn-gold mt-6">
                Shop Onam collection <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {onamProducts.slice(0, 6).map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="overflow-hidden rounded-2xl ring-2 ring-cream/10"
                >
                  <Link to={`/product/${p.id}`}>
                    <img src={p.image} alt={p.name} className="aspect-square w-full object-cover transition hover:scale-105" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Maker Stories */}
      <section id="makers" className="bg-beige/40 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our makers"
            title={<>Meet the people behind the taste</>}
            subtitle="Small Kerala kitchens and home businesses, sharing their craft with the country."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {makers.map((m, i) => (
              <MakerCard key={m.id} maker={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-x py-16 sm:py-20">
        <SectionHeading
          eyebrow="Loved by Malayalis everywhere"
          title={<>From Kerala, with love.</>}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((r, i) => (
            <ReviewCard key={r.id} review={r} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-20">
        <div className="rounded-4xl bg-forest p-10 text-center text-cream">
          <h2 className="font-serif text-3xl sm:text-4xl">Bring Kerala home.</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-cream/70">
            Free delivery across Kerala on orders above ₹799. Dispatched within 24 hours.
          </p>
          <Link to="/shop" className="btn-gold mt-6">
            Start shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
