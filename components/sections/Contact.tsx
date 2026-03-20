'use client';

import { m } from 'framer-motion';
import { type IconType } from 'react-icons';
import { TbMail, TbPhone, TbArrowUpRight, TbMapPin, TbBrain, TbServer, TbDatabase, TbShieldLock } from 'react-icons/tb';
import { SiLinkedin, SiGithub } from 'react-icons/si';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import MagneticButton from '@/components/effects/MagneticButton';
import { CONTACT_METHODS, CONTACT_SUBTEXT, PERSONAL, SERVICES } from '@/lib/constants';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/animations';

const contactIconMap: Record<string, IconType> = {
  mail: TbMail,
  phone: TbPhone,
  linkedin: SiLinkedin,
  github: SiGithub,
};

const serviceIconMap: Record<string, IconType> = {
  brain: TbBrain,
  server: TbServer,
  database: TbDatabase,
  shield: TbShieldLock,
};

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-[clamp(80px,12vh,160px)]">
      <div className="mx-auto max-w-[1200px]">
        {/* Services strip */}
        <m.div
          variants={staggerContainer(0.08, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => {
            const Icon = serviceIconMap[service.icon];
            return (
              <m.div key={service.title} variants={staggerItem}>
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 card-hover-glow cursor-pointer">
                  {Icon && <Icon className="mb-3 h-5 w-5 text-accent-blue/70" />}
                  <h3 className="mb-1.5 text-sm font-semibold text-text-primary">
                    {service.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </m.div>
            );
          })}
        </m.div>

        <div className="section-divider mb-16" />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left — copy + big CTA */}
          <div>
            <SectionHeader label="Contact" title="Let's build something." />

            <m.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-8 max-w-lg text-lg leading-relaxed text-text-secondary"
            >
              {CONTACT_SUBTEXT}
            </m.p>

            <m.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-6 flex items-center gap-2 text-sm text-text-secondary"
            >
              <TbMapPin className="h-4 w-4 text-accent-blue/70" />
              <span>{PERSONAL.location}</span>
            </m.div>

            <m.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <MagneticButton>
                <Button variant="primary" href="mailto:hansenquadros@gmail.com" className="px-8 py-4 text-base">
                  Send an Email
                  <TbArrowUpRight className="h-4 w-4" />
                </Button>
              </MagneticButton>
            </m.div>
          </div>

          {/* Right — contact cards stacked */}
          <m.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4 lg:pt-8"
          >
            {CONTACT_METHODS.map((method) => {
              const Icon = contactIconMap[method.icon];
              return (
                <m.div key={method.label} variants={staggerItem}>
                  <Card
                    href={method.href}
                    external={'external' in method && !!method.external}
                  >
                    <div className="flex items-center gap-4">
                      {Icon && <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-blue/10">
                        <Icon className="h-5 w-5 text-accent-blue/70 group-hover:text-accent-blue transition-colors" />
                      </div>}
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-text-primary">
                          {method.label}
                        </h3>
                        <p className="text-sm text-text-secondary group-hover:text-accent-blue transition-colors truncate">
                          {method.value}
                        </p>
                      </div>
                      <TbArrowUpRight className="h-4 w-4 text-text-secondary/40 group-hover:text-accent-blue transition-colors shrink-0" />
                    </div>
                  </Card>
                </m.div>
              );
            })}
          </m.div>
        </div>
      </div>
    </section>
  );
}
