'use client';

import { type ReactNode } from 'react';
import { LazyMotion, domAnimation } from 'framer-motion';
import { LenisProvider } from './SmoothScroll';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LenisProvider>
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </LenisProvider>
  );
}
