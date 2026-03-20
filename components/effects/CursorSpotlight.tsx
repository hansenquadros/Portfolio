'use client';

import { useEffect } from 'react';

export default function CursorSpotlight() {
  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
    }

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
      style={{
        background:
          'radial-gradient(200px circle at var(--cursor-x) var(--cursor-y), rgba(59,130,246,0.06), transparent 80%)',
      }}
    />
  );
}
