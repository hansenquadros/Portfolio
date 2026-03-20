'use client';

import { PERSONAL, NAV_LINKS } from '@/lib/constants';
import { SiGithub, SiLinkedin } from 'react-icons/si';
import { TbMail } from 'react-icons/tb';
import { useLenis } from '@/components/SmoothScroll';

export default function Footer() {
  const lenis = useLenis();

  return (
    <footer className="border-t border-white/[0.06] px-6 py-8 section-bg-secondary">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Brand + copyright */}
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                lenis?.scrollTo(0);
              }}
              className="text-base font-semibold text-text-primary transition-colors hover:text-accent-blue"
            >
              {PERSONAL.name}
            </a>
            <p className="text-xs text-text-secondary/60">
              &copy; {new Date().getFullYear()} &middot; Built with Next.js & Tailwind
            </p>
          </div>

          {/* Nav links — horizontal */}
          <nav className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  lenis?.scrollTo(link.href, { offset: -80 });
                }}
                className="text-xs text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-text-secondary hover:text-accent-blue hover:border-accent-blue/20 transition-all duration-300"
              aria-label="GitHub"
            >
              <SiGithub className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-text-secondary hover:text-accent-blue hover:border-accent-blue/20 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <SiLinkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PERSONAL.email}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-text-secondary hover:text-accent-blue hover:border-accent-blue/20 transition-all duration-300"
              aria-label="Email"
            >
              <TbMail className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
