'use client';

import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import { TbCertificate } from 'react-icons/tb';
import { SKILLS, SKILL_CATEGORIES, CERTIFICATIONS, type SkillCategory } from '@/lib/constants';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="px-6 py-[clamp(80px,12vh,160px)]">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader label="Skills" title="Technologies I ship with." />

        {/* Category tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs transition-all duration-200 cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-accent-blue text-white shadow-[0_0_12px_rgba(59,130,246,0.25)]'
                  : 'text-text-secondary hover:text-text-primary border border-white/[0.06] hover:border-white/[0.15] hover:bg-white/[0.03]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Badge grid */}
        <m.div layout className="flex flex-wrap gap-2.5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <m.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  type: 'spring',
                  damping: 25,
                  stiffness: 200,
                }}
              >
                <Badge label={skill.name} />
              </m.div>
            ))}
          </AnimatePresence>
        </m.div>

        {/* Certifications */}
        <div className="mt-12 border-t border-white/[0.06] pt-8">
          <h3 className="mb-4 font-mono text-xs uppercase tracking-wide text-text-secondary">
            // certifications
          </h3>
          <ul className="space-y-2.5">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert} className="flex items-center gap-2.5 text-sm text-text-secondary">
                <TbCertificate className="h-4 w-4 shrink-0 text-accent-blue/60" />
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
