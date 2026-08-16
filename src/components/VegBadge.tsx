import { Leaf } from 'lucide-react';
import { classNames } from '@/utils/format';

export default function VegBadge({ veg, className }: { veg: boolean; className?: string }) {
  return (
    <span
      title={veg ? 'Vegetarian' : 'Contains egg'}
      className={classNames(
        'inline-flex h-5 w-5 items-center justify-center rounded border',
        veg ? 'border-forest text-forest' : 'border-brown-300 text-brown-300',
        className
      )}
    >
      <span
        className={classNames(
          'h-2.5 w-2.5 rounded-full',
          veg ? 'bg-forest' : 'bg-brown-300'
        )}
      />
    </span>
  );
}

export function VegPill({ veg, className }: { veg: boolean; className?: string }) {
  return (
    <span
      className={classNames(
        'chip border',
        veg
          ? 'border-forest/30 bg-forest/5 text-forest'
          : 'border-brown-300/40 bg-brown-50 text-brown-400',
        className
      )}
    >
      <Leaf className="h-3 w-3" />
      {veg ? 'Veg' : 'Contains egg'}
    </span>
  );
}
