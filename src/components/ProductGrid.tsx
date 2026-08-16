import type { Product } from '@/types';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  className?: string;
}

export default function ProductGrid({ products, className }: Props) {
  return (
    <div
      className={
        'grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 ' + (className ?? '')
      }
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
