'use client';

import { m } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/lib/animations';

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <m.div
      variants={staggerContainer(0.1, 0)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className="mb-12 md:mb-16"
    >
      <m.p variants={fadeUp} className="mb-3 font-mono text-sm text-accent-blue/70">
        // {label.toLowerCase()}
      </m.p>
      <m.h2
        variants={fadeUp}
        className="text-[clamp(2rem,3.5vw,3rem)] font-semibold text-text-primary leading-tight tracking-[-0.02em]"
      >
        {title}
      </m.h2>
      {description && (
        <m.p
          variants={fadeUp}
          className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary"
        >
          {description}
        </m.p>
      )}
    </m.div>
  );
}
