import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={
        (align === 'center' ? 'mx-auto max-w-2xl text-center ' : '') +
        (className ?? '')
      }
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title mt-2">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-sm text-charcoal/60 sm:text-base">{subtitle}</p>
      )}
    </motion.div>
  );
}
