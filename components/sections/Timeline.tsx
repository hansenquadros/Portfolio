'use client';

import { useRef } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { techIconMap } from '@/lib/tech-icons';
import { TIMELINE, TIMELINE_SUMMARY } from '@/lib/constants';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="px-6 py-[clamp(80px,12vh,160px)] section-bg-secondary">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader label="Experience" title="The journey so far." />

        {/* Timeline */}
        <div ref={containerRef} className="relative">
          {/* Vertical line — left on mobile, center on desktop */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/[0.06] md:left-1/2 md:-translate-x-px">
            <m.div
              className="w-full bg-accent-blue/30 origin-top timeline-line-glow"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Timeline nodes */}
          <div className="space-y-12">
            {TIMELINE.map((milestone, i) => {
              const isLeft = i % 2 === 0;

              return (
                <m.div
                  key={milestone.year}
                  variants={staggerContainer(0.05, 0)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className={`relative flex items-start gap-8 pl-12 md:pl-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot on line */}
                  <div className="absolute left-[11px] top-1 z-10 md:left-1/2 md:-translate-x-1/2">
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-blue opacity-30" />
                      <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-accent-blue bg-bg-primary" />
                    </span>
                  </div>

                  {/* Spacer for centering */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card */}
                  <m.div
                    variants={staggerItem}
                    className="w-full md:w-1/2"
                  >
                    <div className={`rounded-xl border p-5 transition-colors duration-200 ${
                      i === 0
                        ? 'border-accent-blue/15 bg-white/[0.03] hover:border-accent-blue/25'
                        : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]'
                    }`}>
                      {/* Year + Duration */}
                      <div className="flex items-center gap-3 mb-2">
                        <span className="rounded-full bg-accent-blue/10 px-3 py-1 text-xs font-medium text-accent-blue">
                          {milestone.year}
                        </span>
                        {milestone.duration && (
                          <span className="text-xs text-text-secondary">
                            {milestone.duration}
                          </span>
                        )}
                      </div>

                      {/* Org + Title */}
                      <h3 className="text-base font-semibold text-text-primary">
                        {milestone.org}
                      </h3>
                      <p className="mb-1 text-sm font-medium text-accent-blue/80">
                        {milestone.title}
                      </p>
                      {milestone.orgDesc && (
                        <p className="mb-3 text-xs italic text-text-secondary/70">
                          {milestone.orgDesc}
                        </p>
                      )}

                      {/* Bullets */}
                      <ul className="mb-4 space-y-1">
                        {milestone.bullets.map((bullet, j) => (
                          <li
                            key={j}
                            className="text-sm text-text-secondary pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-text-secondary/40"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      {/* Tech badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {milestone.badges.map((badge) => {
                          const Icon = techIconMap[badge];
                          return (
                            <span
                              key={badge}
                              className="inline-flex items-center gap-1 rounded-full bg-white/[0.05] px-2 py-0.5 text-[0.65rem] text-text-secondary"
                            >
                              {Icon && <Icon className="h-3 w-3 shrink-0 opacity-60" />}
                              {badge}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </m.div>
                </m.div>
              );
            })}
          </div>
        </div>

        {/* Summary strip */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-white/[0.06] pt-8 sm:grid-cols-3 md:grid-cols-5"
        >
          {TIMELINE_SUMMARY.map((item) => (
            <AnimatedCounter
              key={item.label}
              value={item.numericValue}
              suffix={item.suffix}
              label={item.label}
            />
          ))}
        </m.div>
      </div>
    </section>
  );
}
