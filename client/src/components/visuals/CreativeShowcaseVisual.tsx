import type { CreativeVisualType } from '@/data/servicesData';
import { cn } from '@/lib/cn';

interface CreativeShowcaseVisualProps {
  type: CreativeVisualType;
  title: string;
  className?: string;
}

/**
 * Studio-grade project-style vector visuals representing HIDIG's
 * Creative & Design Solutions without relying on external stock photos.
 */
export function CreativeShowcaseVisual({
  type,
  title,
  className,
}: CreativeShowcaseVisualProps) {
  return (
    <div
      aria-label={`${title} studio preview`}
      className={cn(
        'relative overflow-hidden rounded-[4px] border border-light-ink/12 bg-[#071629] p-5 text-white',
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
          HIDIG STUDIO // {type.toUpperCase()}
        </span>
        <span className="font-mono text-[10px] text-text-muted">PROJECT PLATE</span>
      </div>

      {type === 'architectural' && (
        <svg viewBox="0 0 420 220" className="w-full h-auto" aria-hidden="true">
          <defs>
            <pattern id="arch-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(192,198,206,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="420" height="220" fill="url(#arch-grid)" />
          {/* Modern Architectural Elevation */}
          <polygon points="60,175 180,175 180,75 60,95" fill="#10253F" stroke="#C0C6CE" strokeWidth="1.2" />
          <polygon points="180,175 350,175 350,55 180,75" fill="#142B45" stroke="#E1E5EA" strokeWidth="1.4" />
          <polygon points="150,95 365,65 365,50 150,82" fill="#E1E5EA" />
          {/* Glass Curtain Wall Mullions */}
          <line x1="215" y1="71" x2="215" y2="175" stroke="rgba(225,229,234,0.35)" />
          <line x1="255" y1="67" x2="255" y2="175" stroke="rgba(225,229,234,0.35)" />
          <line x1="295" y1="62" x2="295" y2="175" stroke="rgba(225,229,234,0.35)" />
          <line x1="180" y1="125" x2="350" y2="120" stroke="rgba(225,229,234,0.35)" />
          {/* Dimension Callout */}
          <line x1="60" y1="194" x2="350" y2="194" stroke="#9BAEC3" strokeDasharray="3 3" />
          <text x="205" y="209" textAnchor="middle" fill="#9BAEC3" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ELEVATION // PERSPECTIVE STUDY
          </text>
        </svg>
      )}

      {type === 'interior' && (
        <svg viewBox="0 0 420 220" className="w-full h-auto" aria-hidden="true">
          <rect width="420" height="220" fill="#0B1D32" />
          {/* Isometric Room Shell */}
          <polygon points="50,40 220,25 220,145 50,175" fill="#10253F" stroke="rgba(192,198,206,0.3)" />
          <polygon points="220,25 370,45 370,175 220,145" fill="#142B45" stroke="rgba(192,198,206,0.35)" />
          <polygon points="50,175 220,145 370,175 210,205" fill="#071629" stroke="rgba(192,198,206,0.25)" />
          {/* Window Light Panel */}
          <polygon points="255,55 340,65 340,128 255,115" fill="#E1E5EA" fillOpacity="0.18" stroke="#E1E5EA" />
          {/* Minimal Conference Table */}
          <polygon points="145,158 230,143 285,156 200,172" fill="#D4DCE5" />
          {/* Material Swatches */}
          <rect x="26" y="24" width="16" height="16" fill="#F8FAFC" />
          <rect x="26" y="46" width="16" height="16" fill="#C0C6CE" />
          <rect x="26" y="68" width="16" height="16" fill="#142B45" stroke="#C0C6CE" />
        </svg>
      )}

      {(type === 'modeling-3d' || type === 'animation') && (
        <svg viewBox="0 0 420 220" className="w-full h-auto" aria-hidden="true">
          <rect width="420" height="220" fill="#071629" />
          {/* Perspective Floor Grid */}
          <path d="M40,180 L380,180 M75,155 L345,155 M110,135 L310,135" stroke="rgba(192,198,206,0.16)" />
          <path d="M210,120 L40,180 M210,120 L125,180 M210,120 L210,180 M210,120 L295,180 M210,120 L380,180" stroke="rgba(192,198,206,0.14)" />
          {/* Faceted 3D Geometric Polyhedron */}
          <polygon points="210,32 276,84 210,104" fill="#F8FAFC" />
          <polygon points="210,32 144,84 210,104" fill="#A6B4C4" />
          <polygon points="144,84 210,104 210,156" fill="#7E90A6" />
          <polygon points="276,84 210,104 210,156" fill="#D4DCE5" />
          {/* Axis Gizmo */}
          <line x1="360" y1="186" x2="360" y2="152" stroke="#E1E5EA" strokeWidth="1.5" />
          <line x1="360" y1="186" x2="392" y2="186" stroke="#9BAEC3" strokeWidth="1.5" />
          <line x1="360" y1="186" x2="342" y2="198" stroke="#C0C6CE" strokeWidth="1.5" />
        </svg>
      )}

      {(type === 'motion' || type === 'video') && (
        <div className="space-y-4">
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-8 flex h-32 items-center justify-center rounded-[2px] border border-white/15 bg-bg-secondary">
              <div className="text-center">
                <div className="mx-auto h-10 w-10 rotate-45 border border-silver-light/80 flex items-center justify-center">
                  <div className="h-3 w-3 bg-silver-light" />
                </div>
                <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-silver">
                  1920 × 1080 // 60 FPS
                </p>
              </div>
            </div>
            <div className="col-span-4 space-y-2 rounded-[2px] border border-white/10 bg-bg-secondary p-2.5">
              <div className="h-2 w-14 bg-silver/40" />
              <div className="h-10 rounded-[2px] bg-surface border border-white/10" />
              <div className="h-2 w-full bg-silver-light/40" />
              <div className="h-2 w-3/4 bg-silver/25" />
            </div>
          </div>

          {/* Multi-Track NLE / Motion Timeline */}
          <div className="space-y-1.5 rounded-[2px] border border-white/10 bg-bg-secondary p-3">
            <div className="flex items-center gap-2">
              <span className="w-8 font-mono text-[9px] text-silver">V1</span>
              <div className="h-3 w-2/3 rounded-[1px] bg-silver-light/80" />
              <div className="h-3 w-1/4 rounded-[1px] bg-surface-elevated border border-white/15" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-8 font-mono text-[9px] text-silver">FX</span>
              <div className="ml-8 h-3 w-1/2 rounded-[1px] bg-silver/45" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-8 font-mono text-[9px] text-silver">AUD</span>
              <div className="h-3 w-full rounded-[1px] bg-surface border border-white/10" />
            </div>
          </div>
        </div>
      )}

      {type === 'presentations' && (
        <div className="space-y-3 py-2">
          <div className="rounded-[2px] border border-white/15 bg-bg-secondary p-5">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-silver">
              EXECUTIVE DECK // SLIDE 01
            </span>
            <div className="mt-3 h-4 w-3/4 bg-white/90" />
            <div className="mt-2 h-2.5 w-1/2 bg-silver/45" />
            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="h-12 border border-white/10 bg-surface p-2">
                <div className="h-1.5 w-8 bg-silver/40" />
                <div className="mt-2 h-2.5 w-12 bg-white/80" />
              </div>
              <div className="h-12 border border-white/10 bg-surface p-2">
                <div className="h-1.5 w-8 bg-silver/40" />
                <div className="mt-2 h-2.5 w-12 bg-white/80" />
              </div>
              <div className="h-12 border border-white/10 bg-surface p-2">
                <div className="h-1.5 w-8 bg-silver/40" />
                <div className="mt-2 h-2.5 w-12 bg-white/80" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
