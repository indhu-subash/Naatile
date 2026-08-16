import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Category } from '@/types';

export default function CategoryCard({ category, index = 0 }: { category: Category; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <Link
        to={`/category/${category.slug}`}
        className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-forest"
      >
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-700/90 via-forest-700/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
          <p className="font-serif text-sm text-gold-200">{category.malayalamName}</p>
          <h3 className="mt-1 flex items-center gap-1.5 font-serif text-xl">
            {category.name}
            <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
          </h3>
          <p className="mt-1 text-xs text-cream/70">{category.tagline}</p>
        </div>
      </Link>
    </motion.div>
  );
}
