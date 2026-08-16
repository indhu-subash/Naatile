import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useRecentlyViewed } from '@/store/RecentlyViewedContext';
import { getProductById } from '@/data/products';
import { formatPrice } from '@/utils/format';
import SectionHeading from '@/components/SectionHeading';

export default function RecentlyViewed() {
  const { ids } = useRecentlyViewed();
  const items = ids.map((id) => getProductById(id)).filter(Boolean);

  if (items.length === 0) return null;

  return (
    <section className="container-x py-12">
      <SectionHeading align="left" eyebrow="Pick up where you left off" title={<>Still thinking about these?</>} className="mx-0" />
      <div className="mt-6 flex gap-4 overflow-x-auto pb-2 no-scrollbar">
        {items.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="w-44 shrink-0"
          >
            <Link to={`/product/${p.id}`} className="card block overflow-hidden">
              <img src={p.image} alt={p.name} className="aspect-square w-full object-cover" />
              <div className="p-3">
                <p className="truncate text-sm font-medium text-forest">{p.name}</p>
                <p className="text-xs text-gold-600">{formatPrice(p.price)}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
