import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { moods } from '@/data/moods';
import { getProductsByMood } from '@/data/products';
import ProductGrid from '@/components/ProductGrid';
import SectionHeading from '@/components/SectionHeading';

export default function MoodPage() {
  const { mood } = useParams();
  const m = moods.find((x) => x.id === mood);
  if (!m) {
    return (
      <div className="container-x py-24 text-center">
        <p className="font-serif text-2xl text-forest">Mood not found.</p>
        <Link to="/" className="btn-primary mt-5">Back home</Link>
      </div>
    );
  }
  const items = getProductsByMood(m.id);
  return (
    <div className="container-x py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-charcoal/60 hover:text-forest">
        <ArrowLeft className="h-4 w-4" /> Back home
      </Link>
      <div className="mt-4">
        <SectionHeading
          align="left"
          eyebrow={`Shop by mood · ${m.emoji}`}
          title={<>{m.title}</>}
          subtitle={m.subtitle}
          className="mx-0 max-w-2xl"
        />
      </div>
      <ProductGrid products={items} className="mt-8" />
    </div>
  );
}
