'use client';

import { cn } from '@/lib/utils';
import { techIconMap } from '@/lib/tech-icons';

interface BadgeProps {
  label: string;
  className?: string;
  showIcon?: boolean;
}

export default function Badge({ label, className, showIcon = true }: BadgeProps) {
  const Icon = showIcon ? techIconMap[label] : undefined;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-text-secondary border border-white/[0.06] transition-colors duration-200 hover:border-accent-blue/30 hover:text-text-primary',
        className,
      )}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0 opacity-60" />}
      {label}
    </span>
  );
}
