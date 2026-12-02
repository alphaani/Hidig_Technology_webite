import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface EyebrowProps extends HTMLAttributes<HTMLDivElement> {
  index?: string;
  label: string;
  tone?: 'dark' | 'light';
}

export function Eyebrow({
  index,
  label,
  tone = 'dark',
  className,
  ...props
}: EyebrowProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]',
        tone === 'light' ? 'text-light-muted' : 'text-silver',
        className,
      )}
      {...props}
    >
      {index && (
        <span
          className={cn(
            'font-mono text-[11px] font-semibold',
            tone === 'light' ? 'text-light-ink' : 'text-text-primary',
          )}
        >
          {index}
        </span>
      )}
      <span
        aria-hidden="true"
        className={cn(
          'h-px w-6',
          tone === 'light' ? 'bg-light-ink/25' : 'bg-silver/40',
        )}
      />
      <span>{label}</span>
    </div>
  );
}

