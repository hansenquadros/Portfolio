'use client';

import { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, PERSONAL } from '@/lib/constants';
import { useLenis } from '@/components/SmoothScroll';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [mobileOpen, lenis]);

  function handleNavClick(href: string) {
    setMobileOpen(false);
    if (lenis) {
      lenis.scrollTo(href, { offset: -80 });
    }
  }

  return (
    <>
      <m.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'nav-glass nav-glow-border'
            : 'nav-glass'
        }`}
      >
        <div className="mx-auto flex items-center justify-between px-6 py-3 max-w-[1200px]">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              lenis?.scrollTo(0);
            }}
            className="text-lg font-semibold text-text-primary transition-colors hover:text-accent-blue"
          >
            {PERSONAL.name}
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm text-text-secondary transition-colors duration-200 hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="primary"
              href="#contact"
              onClick={() => handleNavClick('#contact')}
              className="text-sm px-4 py-2"
            >
              Let&apos;s Talk
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-[110] flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-6 bg-text-primary transition-all duration-300 ${
                mobileOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-text-primary transition-all duration-300 ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-text-primary transition-all duration-300 ${
                mobileOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </m.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center gap-8 bg-bg-primary/95 backdrop-blur-xl md:hidden"
          >
            {NAV_LINKS.map((link, i) => (
              <m.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: i * 0.08 }}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-2xl font-medium text-text-primary transition-colors hover:text-accent-blue"
              >
                {link.label}
              </m.a>
            ))}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <Button
                variant="primary"
                href="#contact"
                onClick={() => handleNavClick('#contact')}
              >
                Let&apos;s Talk
              </Button>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
