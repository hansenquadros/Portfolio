'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  featured?: boolean;
  href?: string;
  external?: boolean;
}

export default function Card({ children, className, featured, href, external }: CardProps) {
  const cardClasses = cn(
    'group relative overflow-hidden rounded-xl border bg-white/[0.02] p-6 cursor-pointer card-hover-glow',
    featured
      ? 'border-accent-blue/15 card-featured-glow'
      : 'border-white/[0.06]',
    className,
  );

  const content = <div className="relative z-10">{children}</div>;

  if (href) {
    return (
      <a
        href={href}
        className="block"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <div className={cardClasses}>{content}</div>
      </a>
    );
  }

  return <div className={cardClasses}>{content}</div>;
}
