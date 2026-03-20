'use client';

import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, animate } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export default function AnimatedCounter({ value, suffix = '', label }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const motionValue = useMotionValue(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(motionValue, value, {
      duration: 2,
      ease: 'easeOut',
    });

    const unsubscribe = motionValue.on('change', (v) => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(v)}${suffix}`;
      }
    });

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [isInView, value, suffix, motionValue]);

  return (
    <div className="text-center">
      <span
        ref={ref}
        className="block font-mono text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-text-primary"
      >
        0{suffix}
      </span>
      <span className="mt-1 block text-xs font-medium uppercase tracking-wide text-text-secondary">
        {label}
      </span>
    </div>
  );
}
