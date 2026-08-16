import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Mood } from '@/data/moods';
import { getProductsByMood } from '@/data/products';

export default function MoodCard({ mood, index = 0 }: { mood: Mood; index?: number }) {
  const count = getProductsByMood(mood.id).length;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      whileHover={{ y: -6 }}
    >
      <Link
        to={`/mood/${mood.id}`}
        className={`group block rounded-3xl bg-gradient-to-br ${mood.accent} p-6 ring-1 ring-black/5 transition-shadow hover:shadow-cardhover`}
      >
        <div className="text-3xl">{mood.emoji}</div>
        <h3 className="mt-4 font-serif text-xl text-forest">{mood.title}</h3>
        <p className="mt-1.5 text-sm text-charcoal/60">{mood.subtitle}</p>
        <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-forest/80">
          Explore {count} picks →
        </p>
      </Link>
    </motion.div>
  );
}
