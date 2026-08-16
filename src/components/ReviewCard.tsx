import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import type { Review } from '@/data/reviews';
import StarRating from './StarRating';

export default function ReviewCard({ review, index = 0 }: { review: Review; index?: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="card flex h-full flex-col p-6"
    >
      <Quote className="h-6 w-6 text-gold-200" />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/80">
        “{review.text}”
      </blockquote>
      <figcaption className="mt-5 border-t border-beige pt-4">
        <StarRating rating={review.rating} />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-forest">{review.name}</span>
          <span className="text-xs text-charcoal/50">{review.place}</span>
        </div>
        <p className="mt-1 text-xs text-charcoal/40">on {review.product}</p>
      </figcaption>
    </motion.figure>
  );
}
