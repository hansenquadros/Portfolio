'use client';

import { m } from 'framer-motion';
import { PERSONAL, HERO_HEADLINE, HERO_SUBTEXT, METRICS } from '@/lib/constants';
import { heroDelays, wordContainerVariants, wordVariants } from '@/lib/animations';
import Button from '@/components/ui/Button';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import MagneticButton from '@/components/effects/MagneticButton';
import { TbDownload } from 'react-icons/tb';
import { useLenis } from '@/components/SmoothScroll';
import DubaiVisual from '@/components/ui/DubaiVisual';

export default function Hero() {
  const lenis = useLenis();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* Subtle dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Subtle top gradient for depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent-blue/[0.03] via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] pt-28 md:pt-32">
        <div className="flex flex-col md:flex-row md:items-center md:gap-12">
          {/* Left — content */}
          <div className="flex-1 min-w-0">
            {/* Availability */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: heroDelays.pill }}
              className="mb-8 flex justify-center md:justify-start"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-emerald/20 bg-accent-emerald/[0.06] px-4 py-1.5 font-mono text-sm text-accent-emerald">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
                </span>
                {PERSONAL.availability}
              </span>
            </m.div>

            {/* Headline */}
            <m.h1
              variants={wordContainerVariants}
              initial="hidden"
              animate="visible"
              className="mb-6 text-center md:text-left"
            >
              {HERO_HEADLINE.map((line, lineIdx) => (
                <span key={lineIdx} className="block overflow-hidden">
                  {line.split(' ').map((word, wordIdx) => (
                    <m.span
                      key={`${lineIdx}-${wordIdx}`}
                      variants={wordVariants}
                      className={`mr-[0.25em] inline-block text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.03em] ${lineIdx === 0 ? 'text-gradient-hero' : 'text-text-primary'}`}
                    >
                      {word}
                    </m.span>
                  ))}
                </span>
              ))}
            </m.h1>

            {/* Subtext */}
            <m.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: heroDelays.subtext }}
              className="mx-auto mb-10 max-w-2xl text-center text-lg leading-relaxed text-text-secondary md:mx-0 md:text-left"
            >
              {HERO_SUBTEXT}
            </m.p>

            {/* CTA Buttons */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: heroDelays.cta }}
              className="flex flex-col items-center gap-4 sm:flex-row md:justify-start"
            >
              <MagneticButton>
                <Button
                  variant="primary"
                  href="#projects"
                  onClick={() => lenis?.scrollTo('#projects', { offset: -80 })}
                >
                  View My Work
                </Button>
              </MagneticButton>
              <Button
                variant="secondary"
                href="#contact"
                onClick={() => lenis?.scrollTo('#contact', { offset: -80 })}
              >
                Get In Touch
              </Button>
              <a
                href="/Hansen-Quadros-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
              >
                <TbDownload className="h-4 w-4" />
                Resume
              </a>
            </m.div>
          </div>

          {/* Right — Dubai globe */}
          <div className="hidden md:block flex-shrink-0">
            <DubaiVisual />
          </div>
        </div>

        {/* Metrics strip */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: heroDelays.metrics }}
          className="mt-16 grid grid-cols-2 gap-8 border-t border-white/[0.06] pt-8 md:grid-cols-4"
        >
          {METRICS.map((metric) => (
            <AnimatedCounter
              key={metric.label}
              value={metric.numericValue}
              suffix={metric.suffix}
              label={metric.label}
            />
          ))}
        </m.div>
      </div>
    </section>
  );
}
