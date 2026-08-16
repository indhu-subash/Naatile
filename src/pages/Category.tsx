import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data/catalog';
import { getProductsByCategory } from '@/data/products';
import ProductGrid from '@/components/ProductGrid';
import SectionHeading from '@/components/SectionHeading';
import { categories as allCats } from '@/data/catalog';

export default function Category() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return (
      <div className="container-x py-24 text-center">
        <p className="font-serif text-2xl text-forest">Category not found.</p>
        <Link to="/shop" className="btn-primary mt-5">Back to shop</Link>
      </div>
    );
  }

  const items = getProductsByCategory(category.slug);

  return (
    <>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <img src={category.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-700/90 to-forest-700/40" />
        </div>
        <div className="container-x relative py-20 text-cream">
          <p className="font-serif text-gold-200">{category.malayalamName}</p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl">{category.name}</h1>
          <p className="mt-3 max-w-md text-cream/80">{category.tagline}</p>
          <Link to="/shop" className="btn-gold mt-6">
            All products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.section>

      <div className="container-x py-10">
        <p className="text-sm text-charcoal/60">
          <span className="font-semibold text-forest">{items.length}</span> products in {category.name}
        </p>
        <ProductGrid products={items} className="mt-6" />

        {/* other categories */}
        <section className="mt-16">
          <SectionHeading align="left" eyebrow="Keep browsing" title={<>Other categories</>} className="mx-0" />
          <div className="mt-6 flex flex-wrap gap-2">
            {allCats
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className="chip border border-beige bg-white px-4 py-2 text-sm text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
                >
                  {c.name}
                </Link>
              ))}
          </div>
        </section>
      </div>
    </>
  );
}
