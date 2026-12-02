import type { ProjectMockupVariant } from '@/data/projectsData';
import { cn } from '@/lib/cn';

interface ProjectMockupProps {
  variant: ProjectMockupVariant;
  title: string;
  className?: string;
}

/**
 * Custom architectural interface & system mockups for Demo Showcase projects.
 * Avoids generic stock photography while visualizing real software structure.
 */
export function ProjectMockup({ variant, title, className }: ProjectMockupProps) {
  return (
    <div
      aria-label={`${title} interface preview`}
      className={cn(
        'relative overflow-hidden rounded-[4px] border border-border-hairline bg-bg-primary p-4 sm:p-5',
        className,
      )}
    >
      {/* Top Browser/Device Frame Chrome */}
      <div className="flex items-center justify-between border-b border-border-hairline pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-silver/30" />
          <span className="h-2 w-2 rounded-full bg-silver/20" />
          <span className="h-2 w-2 rounded-full bg-silver/20" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
          HIDIG // {variant}
        </span>
      </div>

      {variant === 'enterprise-portal' && (
        <div className="mt-4 grid grid-cols-12 gap-3">
          <div className="col-span-3 space-y-2 border-r border-border-hairline pr-3">
            <div className="h-3 w-3/4 rounded-[2px] bg-silver/25" />
            <div className="h-2 w-full rounded-[2px] bg-surface-elevated" />
            <div className="h-2 w-5/6 rounded-[2px] bg-surface" />
            <div className="h-2 w-4/5 rounded-[2px] bg-surface" />
            <div className="h-2 w-full rounded-[2px] bg-surface" />
          </div>
          <div className="col-span-9 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-[2px] border border-border-hairline bg-surface/80 p-2.5">
                <div className="h-1.5 w-10 bg-silver/30" />
                <div className="mt-2 h-3.5 w-14 bg-silver-light/70" />
              </div>
              <div className="rounded-[2px] border border-border-hairline bg-surface/80 p-2.5">
                <div className="h-1.5 w-12 bg-silver/30" />
                <div className="mt-2 h-3.5 w-12 bg-silver-light/50" />
              </div>
              <div className="rounded-[2px] border border-border-hairline bg-surface/80 p-2.5">
                <div className="h-1.5 w-9 bg-silver/30" />
                <div className="mt-2 h-3.5 w-16 bg-emerald-400/50" />
              </div>
            </div>
            <div className="rounded-[2px] border border-border-hairline bg-bg-secondary p-3 space-y-2">
              <div className="flex justify-between border-b border-border-hairline pb-1.5">
                <span className="h-2 w-24 bg-silver/35" />
                <span className="h-2 w-12 bg-silver/20" />
              </div>
              <div className="h-2 w-full bg-surface-elevated/80" />
              <div className="h-2 w-11/12 bg-surface/70" />
              <div className="h-2 w-5/6 bg-surface/70" />
            </div>
          </div>
        </div>
      )}

      {variant === 'mobile-operations' && (
        <div className="mt-4 flex items-center justify-center gap-4 py-2">
          <div className="w-36 rounded-[10px] border border-border-strong bg-bg-secondary p-3 shadow-lg">
            <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-silver/30" />
            <div className="h-12 rounded-[2px] border border-border-hairline bg-surface p-2">
              <div className="h-2 w-16 bg-silver-light/60" />
              <div className="mt-2 h-1.5 w-20 bg-silver/30" />
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-6 rounded-[2px] bg-surface/80 border border-border-hairline" />
              <div className="h-6 rounded-[2px] bg-surface/80 border border-border-hairline" />
            </div>
            <div className="mt-2.5 h-6 rounded-[2px] bg-silver-light/85" />
          </div>
          <div className="hidden sm:block flex-1 space-y-2.5">
            <div className="rounded-[2px] border border-border-hairline bg-surface/60 p-3">
              <div className="font-mono text-[10px] text-silver">SYNC PIPELINE</div>
              <div className="mt-2 h-1.5 w-full bg-surface-elevated">
                <div className="h-full w-3/4 bg-silver-light/70" />
              </div>
            </div>
            <div className="rounded-[2px] border border-border-hairline bg-surface/60 p-3 space-y-1.5">
              <div className="h-2 w-3/4 bg-silver/35" />
              <div className="h-2 w-1/2 bg-silver/20" />
            </div>
          </div>
        </div>
      )}

      {variant === 'commerce-platform' && (
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between rounded-[2px] border border-border-hairline bg-surface/50 px-3 py-2">
            <div className="h-2.5 w-28 bg-silver-light/50" />
            <div className="flex gap-2">
              <div className="h-4 w-12 rounded-[2px] bg-surface-elevated" />
              <div className="h-4 w-14 rounded-[2px] bg-silver-light/80" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="rounded-[2px] border border-border-hairline bg-bg-secondary p-2.5"
              >
                <div className="h-14 rounded-[2px] bg-surface-elevated/80 border border-border-hairline" />
                <div className="mt-2 h-2 w-4/5 bg-silver/40" />
                <div className="mt-1.5 h-2 w-1/2 bg-silver/20" />
              </div>
            ))}
          </div>
        </div>
      )}

      {(variant === 'security-telemetry' ||
        variant === 'design-system' ||
        variant === 'brand-identity') && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-[2px] border border-border-hairline bg-surface/70 p-3 space-y-2">
            <div className="h-2 w-16 bg-silver/45" />
            <div className="h-14 rounded-[2px] border border-border-hairline bg-bg-secondary flex items-center justify-center">
              <div className="h-7 w-7 rotate-45 border border-silver-light/60" />
            </div>
          </div>
          <div className="rounded-[2px] border border-border-hairline bg-surface/70 p-3 space-y-2">
            <div className="h-2 w-20 bg-silver/45" />
            <div className="space-y-1.5 pt-1">
              <div className="h-2 w-full bg-silver-light/40" />
              <div className="h-2 w-5/6 bg-silver/25" />
              <div className="h-2 w-3/4 bg-silver/20" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

