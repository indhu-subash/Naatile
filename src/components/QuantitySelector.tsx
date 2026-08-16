import { Minus, Plus } from 'lucide-react';

interface Props {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export default function QuantitySelector({ value, onChange, min = 1, max = 99, size = 'md' }: Props) {
  const btn =
    size === 'sm'
      ? 'h-7 w-7 text-xs'
      : 'h-9 w-9 text-sm';
  const disableMinus = value <= min;
  const disablePlus = value >= max;

  return (
    <div className="inline-flex items-center rounded-full border border-beige bg-white">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disableMinus}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={`${btn} grid place-items-center rounded-full text-forest transition hover:bg-forest/5 disabled:opacity-40`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[2ch] text-center text-sm font-semibold tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disablePlus}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={`${btn} grid place-items-center rounded-full text-forest transition hover:bg-forest/5 disabled:opacity-40`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
