'use client';

import { m } from 'framer-motion';
import { type IconType } from 'react-icons';
import {
  TbBolt,
  TbEye,
  TbShieldLock,
  TbRobot,
  TbStack2,
  TbGitBranch,
} from 'react-icons/tb';
import SectionHeader from '@/components/ui/SectionHeader';
import { ARCHITECTURE_PRINCIPLES } from '@/lib/constants';
import { staggerContainer, staggerItem } from '@/lib/animations';

const iconMap: Record<string, IconType> = {
  zap: TbBolt,
  eye: TbEye,
  shield: TbShieldLock,
  bot: TbRobot,
  layers: TbStack2,
  git: TbGitBranch,
};

export default function Architecture() {
  return (
    <section id="architecture" className="px-6 py-[clamp(80px,12vh,160px)] section-bg-secondary">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader label="Philosophy" title="How I think about systems." />

        <m.div
          variants={staggerContainer(0.08, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ARCHITECTURE_PRINCIPLES.map((principle) => {
            const Icon = iconMap[principle.icon];
            return (
              <m.div
                key={principle.title}
                variants={staggerItem}
                className="group relative cursor-pointer rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 card-hover-glow"
              >
                {/* Number + Icon */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-accent-blue/40 group-hover:text-accent-blue/70 transition-colors">
                    {principle.number}
                  </span>
                  {Icon && (
                    <Icon className="h-4 w-4 text-accent-blue/50 transition-colors duration-200 group-hover:text-accent-blue" />
                  )}
                </div>

                {/* Title */}
                <h3 className="mb-2 text-[0.95rem] font-semibold leading-snug text-text-primary">
                  {principle.title}
                </h3>

                {/* Description */}
                <p className="mb-4 text-sm leading-relaxed text-text-secondary">
                  {principle.description}
                </p>

                {/* Proof line */}
                <div className="border-t border-white/[0.04] pt-3">
                  <p className="font-mono text-[0.7rem] leading-relaxed text-accent-blue/60">
                    {principle.proof}
                  </p>
                </div>
              </m.div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}
