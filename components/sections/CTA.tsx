'use client';

import { m } from 'framer-motion';
import { type IconType } from 'react-icons';
import { TbBrain, TbServer, TbDatabase, TbShieldLock } from 'react-icons/tb';
import Card from '@/components/ui/Card';
import { SERVICES } from '@/lib/constants';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/animations';
import { useLenis } from '@/components/SmoothScroll';

const iconMap: Record<string, IconType> = {
  brain: TbBrain,
  server: TbServer,
  database: TbDatabase,
  shield: TbShieldLock,
};

export default function CTA() {
  const lenis = useLenis();

  return (
    <section className="px-6 py-[clamp(80px,12vh,160px)]">
      <div className="mx-auto max-w-[1200px] text-center">
        <m.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-3 font-mono text-sm text-accent-blue/70"
        >
          // services
        </m.p>
        <m.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-4 text-[clamp(2rem,3.5vw,3rem)] font-semibold text-text-primary tracking-[-0.02em]"
        >
          Have a project in mind?
        </m.h2>

        <m.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 text-lg text-text-secondary max-w-xl mx-auto"
        >
          From AI platforms to enterprise ecommerce — here&apos;s how I can help.
        </m.p>

        <m.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <m.div key={service.title} variants={staggerItem}>
                <button
                  onClick={() => lenis?.scrollTo('#contact', { offset: -80 })}
                  className="w-full text-left cursor-pointer"
                >
                  <Card className="h-full">
                    {Icon && <Icon className="mb-3 h-5 w-5 text-accent-blue/70" />}
                    <h3 className="mb-2 text-sm font-semibold text-text-primary">
                      {service.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {service.description}
                    </p>
                  </Card>
                </button>
              </m.div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}
