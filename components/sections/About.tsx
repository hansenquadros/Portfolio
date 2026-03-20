'use client';

import { m } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Terminal from '@/components/ui/Terminal';
import { ABOUT_PARAGRAPHS } from '@/lib/constants';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/animations';

export default function About() {
  return (
    <section id="about" className="px-6 py-[clamp(80px,12vh,160px)]">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader label="About" title="Refuse to be boxed in." />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <m.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-5"
          >
            {ABOUT_PARAGRAPHS.map((paragraph, i) => (
              <m.p
                key={i}
                variants={staggerItem}
                className="text-base leading-[1.75] text-text-secondary"
              >
                {paragraph}
              </m.p>
            ))}
          </m.div>

          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <Terminal />
          </m.div>
        </div>
      </div>
    </section>
  );
}
