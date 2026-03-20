'use client';

import { m } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import { PROJECTS } from '@/lib/constants';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const standard = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="px-6 py-[clamp(80px,12vh,160px)] section-bg-secondary">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader label="Projects" title="Systems I've built." />

        <m.div
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {featured.map((project) => (
            <m.div key={project.id} variants={staggerItem}>
              <div className="group h-full rounded-xl border border-accent-blue/15 bg-white/[0.02] p-6 cursor-pointer card-hover-glow card-featured-glow border-l-2 border-l-accent-blue">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent-blue transition-colors duration-200">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-accent-blue/70">
                    {project.company}
                  </span>
                </div>

                <p className="text-sm text-text-secondary mb-4">
                  {project.description}
                </p>

                {project.problem && project.solution && (
                  <div className="mb-5 space-y-2 text-sm text-text-secondary">
                    <p>
                      <span className="font-mono text-xs text-text-secondary/60">problem </span>
                      {project.problem}
                    </p>
                    <p>
                      <span className="font-mono text-xs text-accent-blue/60">solution </span>
                      {project.solution}
                    </p>
                  </div>
                )}

                <div className="mb-5">
                  <span className="block font-mono text-3xl font-bold text-text-primary">
                    {project.metric.value}
                  </span>
                  <span className="font-mono text-xs text-text-secondary">
                    {project.metric.label}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <Badge key={t} label={t} />
                  ))}
                </div>
              </div>
            </m.div>
          ))}
        </m.div>

        <m.div
          variants={staggerContainer(0.1, 0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-6 grid gap-6 md:grid-cols-3"
        >
          {standard.map((project) => (
            <m.div key={project.id} variants={staggerItem}>
              <div className="group h-full rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 cursor-pointer card-hover-glow">
                <div className="mb-3">
                  <h3 className="text-base font-semibold text-text-primary group-hover:text-accent-blue transition-colors duration-200">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-text-secondary/60">{project.company}</span>
                </div>

                <p className="text-sm text-text-secondary mb-4">
                  {project.description}
                </p>

                <div className="mb-4">
                  <span className="block font-mono text-2xl font-bold text-text-primary">
                    {project.metric.value}
                  </span>
                  <span className="font-mono text-xs text-text-secondary">
                    {project.metric.label}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <Badge key={t} label={t} className="text-[0.65rem] px-2 py-0.5" />
                  ))}
                </div>
              </div>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
