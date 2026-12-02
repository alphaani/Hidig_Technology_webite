import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: 'base' | 'elevated' | 'subtle' | 'light';
  reticles?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: ReactNode;
}

const elevationClasses = {
  base: 'bg-surface border border-border-hairline text-text-primary',
  elevated: 'bg-surface-elevated border border-border-strong text-text-primary shadow-[0_20px_50px_-15px_rgba(2,8,18,0.6)]',
  subtle: 'bg-bg-secondary/80 border border-border-hairline text-text-primary',
  light: 'bg-light-surface border border-light-ink/12 text-light-ink',
};

const paddingClasses = {
  none: 'p-0',
  sm: 'p-4 md:p-5',
  md: 'p-6 md:p-8',
  lg: 'p-8 md:p-10',
};

/**
 * Architectural surface frame with optional corner registration marks.
 */
export function Surface({
  elevation = 'base',
  reticles = false,
  padding = 'md',
  className,
  children,
  ...props
}: SurfaceProps) {
  const reticleTone = elevation === 'light' ? 'border-light-ink/30' : 'border-silver/35';

  return (
    <div
      className={cn(
        'relative rounded-[4px] transition-colors duration-200',
        elevationClasses[elevation],
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {reticles && (
        <>
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t border-l', reticleTone)}
          />
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 border-t border-r', reticleTone)}
          />
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l', reticleTone)}
          />
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r', reticleTone)}
          />
        </>
      )}
      {children}
    </div>
  );
}

