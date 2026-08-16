import { Star } from 'lucide-react';
import { classNames } from '@/utils/format';

interface Props {
  rating: number;
  reviews?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export default function StarRating({ rating, reviews, size = 'sm', className }: Props) {
  const star = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className={classNames('flex items-center gap-1.5', className)}>
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={classNames(
              star,
              i <= Math.round(rating) ? 'fill-gold text-gold' : 'fill-beige text-beige'
            )}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-charcoal/70">
        {rating.toFixed(1)}
        {reviews !== undefined && <span className="text-charcoal/40"> ({reviews})</span>}
      </span>
    </div>
  );
}
