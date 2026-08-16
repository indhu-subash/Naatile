import { motion } from 'framer-motion';
import type { Maker } from '@/data/makers';
import { MapPin } from 'lucide-react';

export default function MakerCard({ maker, index = 0 }: { maker: Maker; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-beige">
        <img
          src={maker.image}
          alt={maker.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-700/70 to-transparent" />
        <div className="absolute bottom-3 left-4 text-cream">
          <p className="flex items-center gap-1 text-xs text-gold-200">
            <MapPin className="h-3 w-3" />
            {maker.place}
          </p>
          <h3 className="font-serif text-lg">{maker.name}</h3>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm leading-relaxed text-charcoal/70">{maker.story}</p>
        <div className="mt-4 flex items-center justify-between border-t border-beige pt-3 text-xs">
          <span className="font-medium text-gold-600">{maker.specialty}</span>
          <span className="text-charcoal/50">{maker.years} years</span>
        </div>
      </div>
    </motion.div>
  );
}
