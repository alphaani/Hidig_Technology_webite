import { CheckCircle2, Globe, Layers, ShieldCheck } from 'lucide-react';
import { HidigEmblem } from '@/components/brand/HidigLogo';
import { cn } from '@/lib/cn';

export type HeroPracticeLayer = 'engineering' | 'design' | 'infrastructure';

interface HeroArchitectureVisualProps {
  activeLayer: HeroPracticeLayer;
  onSelectLayer: (layer: HeroPracticeLayer) => void;
}

const layerSpecs: Record<
  HeroPracticeLayer,
  {
    badge: string;
    title: string;
    subtitle: string;
    points: string[];
    highlightLabel: string;
    previewRows: Array<{ name: string; detail: string; status: string }>;
  }
> = {
  engineering: {
    badge: 'Software & Digital Platforms',
    title: 'Systems Built Around Your Daily Work',
    subtitle:
      'Replace scattered spreadsheets and manual paperwork with fast, organized web portals, mobile apps, and management software.',
    points: [
      'University & school records, fee tracking, and student portals',
      'Company websites, booking platforms, and online stores',
      'Android & iOS mobile apps connected to your central dashboard',
    ],
    highlightLabel: 'Custom Software & Web Preview',
    previewRows: [
      { name: 'Student & Staff Portal', detail: 'Admissions, records & fee tracking', status: 'Organized' },
      { name: 'Business Operations Hub', detail: 'Invoices, inventory & branch reports', status: 'Live Sync' },
      { name: 'Mobile Booking Companion', detail: 'Android & iOS customer access', status: 'Mobile Ready' },
    ],
  },
  design: {
    badge: 'Creative & 3D Design Studio',
    title: 'Visuals That Make Your Brand Memorable',
    subtitle:
      'From clean logos and modern app interfaces to realistic 3D building renders, interior concepts, and promotional video edits.',
    points: [
      'Website & mobile app UI/UX design and brand identity systems',
      'Architectural exterior & interior visualization and 3D modeling',
      'Motion graphics, 2D/3D animation, and presentation decks',
    ],
    highlightLabel: 'Design & 3D Studio Deliverables',
    previewRows: [
      { name: 'Architectural & Interior 3D', detail: 'Photorealistic building & room previews', status: 'High Detail' },
      { name: 'Brand Identity & Logo Kit', detail: 'Print, web & corporate guidelines', status: 'Vector Ready' },
      { name: 'Motion & Video Storytelling', detail: 'Animated explainers & pitch decks', status: 'Studio Grade' },
    ],
  },
  infrastructure: {
    badge: 'IT Support, Networks & Security',
    title: 'Reliable Computers, Wi-Fi & Protection',
    subtitle:
      'Practical hardware setup, structured office networks, CCTV camera installation, and security protection to keep work moving.',
    points: [
      'Office computer installation, troubleshooting & technical care',
      'Reliable LAN/WAN cabling, campus Wi-Fi & CCTV monitoring',
      'Website & network security checks to protect important data',
    ],
    highlightLabel: 'Office Infrastructure Overview',
    previewRows: [
      { name: 'Office Wi-Fi & LAN Setup', detail: 'Fast coverage across rooms & floors', status: 'Structured' },
      { name: 'CCTV Security Cameras', detail: '24/7 monitoring & NVR recording', status: 'Protected' },
      { name: 'Workstation & Security Care', detail: 'Maintenance, backups & hardening', status: 'Supported' },
    ],
  },
};

export function HeroArchitectureVisual({
  activeLayer,
  onSelectLayer,
}: HeroArchitectureVisualProps) {
  const currentSpec = layerSpecs[activeLayer];

  const layerTabs: Array<{ id: HeroPracticeLayer; label: string; icon: typeof Globe }> = [
    { id: 'engineering', label: 'Software & Web', icon: Globe },
    { id: 'design', label: 'Design & 3D', icon: Layers },
    { id: 'infrastructure', label: 'IT & Security', icon: ShieldCheck },
  ];

  return (
    <div className="rounded-[6px] border border-border-strong bg-bg-secondary/95 p-5 sm:p-6 shadow-[0_24px_60px_-20px_rgba(2,8,18,0.8)]">
      {/* Executive Header */}
      <div className="flex items-center justify-between border-b border-border-hairline pb-4">
        <div className="flex items-center gap-3">
          <HidigEmblem className="h-6 w-6 shrink-0" />
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] uppercase text-text-primary">
              HIDIG Client Solutions
            </p>
            <p className="text-[11px] text-text-muted">Explore how we help organizations grow</p>
          </div>
        </div>
        <span className="rounded-[4px] border border-border-hairline bg-bg-primary px-2.5 py-1 text-[11px] font-medium text-silver-light">
          Wajir, Kenya
        </span>
      </div>

      {/* Interactive Practice Tabs */}
      <div
        className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3"
        role="tablist"
        aria-label="HIDIG Practice Areas"
      >
        {layerTabs.map((tab) => {
          const isActive = activeLayer === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectLayer(tab.id)}
              className={cn(
                'flex items-center justify-center gap-1.5 rounded-[4px] border px-2.5 py-2.5 text-xs font-medium transition-colors cursor-pointer',
                isActive
                  ? 'border-silver-light bg-surface-elevated text-text-primary shadow-sm'
                  : 'border-border-hairline bg-bg-primary/60 text-text-muted hover:border-border-strong hover:text-silver-light',
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-silver" aria-hidden="true" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Clear Executive Summary + Visual Preview Card */}
      <div className="mt-5 rounded-[4px] border border-border-hairline bg-bg-primary p-5">
        <span className="inline-block rounded-[2px] border border-border-hairline bg-bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-silver-light">
          {currentSpec.badge}
        </span>

        <h3 className="mt-3 text-lg font-semibold leading-snug text-text-primary">
          {currentSpec.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">{currentSpec.subtitle}</p>

        {/* Tangible Deliverable Preview Rows */}
        <div className="mt-5 space-y-2.5 border-t border-border-hairline pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-silver">
            {currentSpec.highlightLabel}
          </p>
          {currentSpec.previewRows.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between gap-3 rounded-[4px] border border-border-hairline/80 bg-bg-secondary/70 px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-text-primary">{row.name}</p>
                <p className="truncate text-[11px] text-text-muted">{row.detail}</p>
              </div>
              <span className="shrink-0 rounded-[2px] border border-border-strong bg-surface px-2 py-0.5 text-[10px] font-medium text-silver-light">
                {row.status}
              </span>
            </div>
          ))}
        </div>

        {/* Plain Key Outcomes */}
        <ul className="mt-4 space-y-1.5 border-t border-border-hairline pt-3.5">
          {currentSpec.points.map((point) => (
            <li key={point} className="flex items-start gap-2 text-xs text-silver-light">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-silver" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
