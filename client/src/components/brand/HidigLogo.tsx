import type { SVGProps } from 'react';
import { cn } from '@/lib/cn';

export interface HidigLogoProps {
  variant?: 'emblem' | 'horizontal' | 'stacked';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  tone?: 'silver' | 'monochrome' | 'dark';
  showTagline?: boolean;
  className?: string;
}

const emblemSizes: Record<NonNullable<HidigLogoProps['size']>, string> = {
  xs: 'h-7 w-7',
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-16 w-16',
  xl: 'h-24 w-24',
};

const wordmarkSizes: Record<NonNullable<HidigLogoProps['size']>, { title: string; sub: string }> = {
  xs: { title: 'text-sm tracking-[0.14em]', sub: 'text-[8px] tracking-[0.26em]' },
  sm: { title: 'text-base tracking-[0.16em]', sub: 'text-[9px] tracking-[0.28em]' },
  md: { title: 'text-lg tracking-[0.16em]', sub: 'text-[10px] tracking-[0.3em]' },
  lg: { title: 'text-2xl tracking-[0.16em]', sub: 'text-xs tracking-[0.32em]' },
  xl: { title: 'text-3xl tracking-[0.18em]', sub: 'text-sm tracking-[0.34em]' },
};

interface LeafSpec {
  cx: number;
  cy: number;
  angle: number;
  scale?: number;
}

const LEFT_LEAVES: LeafSpec[] = [
  { cx: 68, cy: 162, angle: -125, scale: 0.92 },
  { cx: 52, cy: 151, angle: -135, scale: 0.96 },
  { cx: 38, cy: 136, angle: -145, scale: 1.0 },
  { cx: 27, cy: 118, angle: -156, scale: 1.02 },
  { cx: 20, cy: 98, angle: -168, scale: 0.98 },
  { cx: 18, cy: 78, angle: -178, scale: 0.94 },
  { cx: 78, cy: 152, angle: -65, scale: 0.86 },
  { cx: 62, cy: 139, angle: -78, scale: 0.92 },
  { cx: 49, cy: 123, angle: -92, scale: 0.95 },
  { cx: 39, cy: 105, angle: -104, scale: 0.94 },
  { cx: 33, cy: 87, angle: -115, scale: 0.9 },
];

function FacetedLeaf({
  cx,
  cy,
  angle,
  scale = 1,
  lightFill,
  shadeFill,
}: LeafSpec & { lightFill: string; shadeFill: string }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${angle}) scale(${scale})`}>
      <path d="M0 0 C3 -7, 10 -12, 18 -13 C12 -6, 6 -1, 0 0 Z" fill={lightFill} />
      <path d="M0 0 C6 -1, 12 -6, 18 -13 C15 -5, 8 1, 0 0 Z" fill={shadeFill} />
    </g>
  );
}

/**
 * Official HIDIG Technologies emblem: faceted silver star cradled by symmetrical laurel branches.
 */
export function HidigEmblem({
  tone = 'silver',
  className,
  ...props
}: SVGProps<SVGSVGElement> & { tone?: HidigLogoProps['tone'] }) {
  const light = tone === 'dark' ? '#071629' : '#F8FAFC';
  const midLight = tone === 'dark' ? '#10253F' : '#E1E5EA';
  const midShade = tone === 'dark' ? '#1E3A5F' : tone === 'monochrome' ? '#D4DCE5' : '#A6B4C4';
  const deepShade = tone === 'dark' ? '#334E6E' : tone === 'monochrome' ? '#C0C6CE' : '#7E90A6';

  return (
    <svg
      viewBox="0 0 200 192"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      {...props}
    >
      <path
        d="M115 178 C78 168, 43 139, 25 84"
        stroke={midLight}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M85 178 C122 168, 157 139, 175 84"
        stroke={midShade}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {LEFT_LEAVES.map((leaf, idx) => (
        <FacetedLeaf key={`l-${idx}`} {...leaf} lightFill={light} shadeFill={midShade} />
      ))}

      {LEFT_LEAVES.map((leaf, idx) => (
        <FacetedLeaf
          key={`r-${idx}`}
          cx={200 - leaf.cx}
          cy={leaf.cy}
          angle={180 - leaf.angle}
          scale={leaf.scale}
          lightFill={midLight}
          shadeFill={deepShade}
        />
      ))}

      <polygon points="100,86 84.5,64.8 100,16" fill={light} />
      <polygon points="100,86 100,16 115.5,64.8" fill={midShade} />
      <polygon points="100,86 115.5,64.8 166.6,64.3" fill={midLight} />
      <polygon points="100,86 166.6,64.3 125.1,94.2" fill={deepShade} />
      <polygon points="100,86 125.1,94.2 141.2,142.7" fill={midLight} />
      <polygon points="100,86 141.2,142.7 100,112.4" fill={deepShade} />
      <polygon points="100,86 100,112.4 58.8,142.7" fill={midShade} />
      <polygon points="100,86 58.8,142.7 74.9,94.2" fill={light} />
      <polygon points="100,86 74.9,94.2 33.4,64.3" fill={deepShade} />
      <polygon points="100,86 33.4,64.3 84.5,64.8" fill={light} />
    </svg>
  );
}

export function HidigLogo({
  variant = 'horizontal',
  size = 'md',
  tone = 'silver',
  showTagline = false,
  className,
}: HidigLogoProps) {
  const titleColor = tone === 'dark' ? 'text-light-ink' : 'text-text-primary';
  const subColor = tone === 'dark' ? 'text-light-muted' : 'text-silver';

  if (variant === 'emblem') {
    return (
      <span className={cn('inline-flex items-center justify-center', className)}>
        <HidigEmblem tone={tone} className={emblemSizes[size]} />
      </span>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={cn('inline-flex flex-col items-center text-center select-none', className)}>
        <HidigEmblem tone={tone} className={emblemSizes[size]} />
        <div className="mt-3 flex flex-col items-center">
          <span
            className={cn(
              'font-display font-semibold uppercase leading-none',
              titleColor,
              wordmarkSizes[size].title,
            )}
          >
            HIDIG
          </span>
          <span
            className={cn(
              'mt-1.5 font-mono uppercase leading-none',
              subColor,
              wordmarkSizes[size].sub,
            )}
          >
            TECHNOLOGIES
          </span>
          {showTagline && (
            <span className="mt-3 text-xs text-text-muted tracking-wide">
              Technology That Moves Businesses Forward.
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <HidigEmblem tone={tone} className={emblemSizes[size]} />
      <div className="flex flex-col">
        <span
          className={cn(
            'font-display font-semibold uppercase leading-none',
            titleColor,
            wordmarkSizes[size].title,
          )}
        >
          HIDIG
        </span>
        <span
          className={cn(
            'mt-1 font-mono uppercase leading-none',
            subColor,
            wordmarkSizes[size].sub,
          )}
        >
          TECHNOLOGIES
        </span>
      </div>
    </div>
  );
}
