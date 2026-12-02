import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ContainerSize = 'narrow' | 'default' | 'wide' | 'full';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  as?: ElementType;
  children: ReactNode;
}

const containerWidths: Record<ContainerSize, string> = {
  narrow: 'max-w-[48rem]',
  default: 'max-w-[77.5rem]',
  wide: 'max-w-[87.5rem]',
  full: 'max-w-none',
};

export function Container({
  size = 'default',
  as: Component = 'div',
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-5 sm:px-8 lg:px-10',
        containerWidths[size],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export type SectionTone = 'primary' | 'secondary' | 'surface' | 'light';
export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: SectionTone;
  spacing?: SectionSpacing;
  hairlineTop?: boolean;
  hairlineBottom?: boolean;
  gridOverlay?: boolean;
  children: ReactNode;
}

const toneClasses: Record<SectionTone, string> = {
  primary: 'bg-bg-primary text-text-primary',
  secondary: 'bg-bg-secondary text-text-primary',
  surface: 'bg-surface text-text-primary',
  light: 'bg-light-bg text-light-ink',
};

const spacingClasses: Record<SectionSpacing, string> = {
  none: 'py-0',
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-24',
  lg: 'py-20 md:py-32',
};

export function Section({
  tone = 'primary',
  spacing = 'md',
  hairlineTop = false,
  hairlineBottom = false,
  gridOverlay = false,
  className,
  children,
  ...props
}: SectionProps) {
  const borderColor = tone === 'light' ? 'border-light-ink/10' : 'border-border-hairline';

  return (
    <section
      className={cn(
        'relative overflow-x-clip',
        toneClasses[tone],
        spacingClasses[spacing],
        hairlineTop && `border-t ${borderColor}`,
        hairlineBottom && `border-b ${borderColor}`,
        gridOverlay && 'bg-architectural-grid',
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

