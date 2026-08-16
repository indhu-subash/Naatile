import SectionHeading from '@/components/SectionHeading';
import CategoryCard from '@/components/CategoryCard';
import { categories } from '@/data/catalog';

export default function Categories() {
  return (
    <div className="container-x py-12">
      <SectionHeading
        eyebrow="Browse the shelves"
        title={<>All categories</>}
        subtitle="Pick a shelf — from crispy snacks and traditional sweets to homemade pickles and hill-grown coffee."
      />
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((c, i) => (
          <CategoryCard key={c.slug} category={c} index={i} />
        ))}
      </div>
    </div>
  );
}
