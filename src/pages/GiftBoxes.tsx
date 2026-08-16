import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Gift, Sparkles } from 'lucide-react';
import { getProductsByCategory } from '@/data/products';
import ProductGrid from '@/components/ProductGrid';
import SectionHeading from '@/components/SectionHeading';

export default function GiftBoxes() {
  const boxes = getProductsByCategory('gift-boxes');
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-700 to-forest py-16 text-cream sm:py-20">
        <div className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative">
          <span className="chip bg-gold/20 text-gold-200">
            <Sparkles className="h-3.5 w-3.5" /> Curated Kerala hampers
          </span>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl text-cream sm:text-5xl text-balance">
            Send a little piece of Kerala, wrapped like a gift.
          </h1>
          <p className="mt-4 max-w-md text-cream/70">
            Ready-made boxes for every occasion — or build your own with the exact snacks and sweets
            they’ll love.
          </p>
          <Link to="/build-a-box" className="btn-gold mt-6">
            <Gift className="h-4 w-4" /> Build your own box
          </Link>
        </div>
      </section>

      <div className="container-x py-12">
        <SectionHeading align="left" eyebrow="Ready-made hampers" title={<>Naatile gift boxes</>} className="mx-0" />
        <ProductGrid products={boxes} className="mt-8" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 overflow-hidden rounded-4xl bg-beige/60 p-8 text-center sm:p-12"
        >
          <h2 className="font-serif text-2xl text-forest sm:text-3xl">Want it your way?</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-charcoal/60">
            Build a custom Kerala box — choose the size, pick the products, set the occasion and add
            a handwritten note.
          </p>
          <Link to="/build-a-box" className="btn-primary mt-6">
            Start building <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </>
  );
}
