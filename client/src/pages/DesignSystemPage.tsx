import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Layers,
  RefreshCw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { HidigLogo } from '@/components/brand/HidigLogo';
import {
  HairlineRule,
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { Button, LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import {
  boundariesPlaceholderNotice,
} from '@/pages/designSystemData';
import {
  brandColors,
  breakpoints,
  spacingTokens,
  typographyScale,
} from '@/lib/tokens';

const sectionIndex = [
  { id: 'brand-mark', code: '01', label: 'Brand Mark' },
  { id: 'color-system', code: '02', label: 'Color Palette' },
  { id: 'typography', code: '03', label: 'Typography' },
  { id: 'layout-grid', code: '04', label: 'Layout & Grid' },
  { id: 'components', code: '05', label: 'Components' },
  { id: 'motion', code: '06', label: 'Motion' },
];

export function DesignSystemPage() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);
  const [motionReplayKey, setMotionReplayKey] = useState(0);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedToken(label);
      window.setTimeout(() => setCopiedToken(null), 1800);
    } catch {
      setCopiedToken(label);
      window.setTimeout(() => setCopiedToken(null), 1800);
    }
  };

  const triggerLoadingPreview = () => {
    setIsLoadingDemo(true);
    window.setTimeout(() => setIsLoadingDemo(false), 1400);
  };

  return (
    <PageTransition>
      {/* 00 // ARCHITECTURAL HEADER */}
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow index="PHASE 01" label="Foundation & Visual Design System" />
              <h1 className="mt-6 type-display-xl text-text-primary">
                Architectural Clarity.
                <br />
                Engineered for Trust.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted">
                The foundational design tokens, typographic scale, silver-and-navy palette,
                navigation architecture, and reusable UI primitives for{' '}
                <span className="text-text-primary font-medium">HIDIG Technologies</span>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <LinkButton
                  to="/contact"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Start a Project
                </LinkButton>
                <a
                  href="#brand-mark"
                  className="inline-flex h-12 items-center gap-2 rounded-[4px] border border-border-strong px-6 text-sm font-medium text-text-primary transition-colors hover:border-silver-light hover:bg-surface/60"
                >
                  Inspect Specifications
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <Surface elevation="subtle" reticles padding="md">
                <div className="flex items-center justify-between border-b border-border-hairline pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                    System Status
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Phase 1 Active
                  </span>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-muted">Stack</dt>
                    <dd className="font-mono text-xs text-text-primary">
                      React 19 + TS + Vite + TW4
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-muted">Primary Canvas</dt>
                    <dd className="font-mono text-xs text-silver-light">#071629</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-muted">Accent Metal</dt>
                    <dd className="font-mono text-xs text-silver-light">#C0C6CE</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-muted">Typefaces</dt>
                    <dd className="font-mono text-xs text-text-primary">
                      Space Grotesk / Inter
                    </dd>
                  </div>
                </dl>
              </Surface>
            </div>
          </div>

          {/* Section Quick-Jump Bar */}
          <nav
            aria-label="Design System Sections"
            className="mt-14 grid grid-cols-2 gap-px border border-border-hairline bg-border-hairline sm:grid-cols-3 lg:grid-cols-6"
          >
            {sectionIndex.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center justify-between bg-bg-primary px-4 py-3.5 transition-colors hover:bg-surface"
              >
                <span className="text-sm font-medium text-silver-light group-hover:text-text-primary">
                  {item.label}
                </span>
                <span className="font-mono text-[11px] text-text-muted group-hover:text-silver">
                  {item.code}
                </span>
              </a>
            ))}
          </nav>
        </Container>
      </Section>

      {/* 01 // BRAND MARK & LOGO SYSTEM */}
      <Section id="brand-mark" tone="secondary" spacing="md" hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="01" label="Brand Identity & Vector Emblem" />
            <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="type-h1 text-text-primary">
                  Faceted Silver Emblem & Architectural Wordmark
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-text-muted">
                  Crafted from the official HIDIG Technologies star-and-laurel emblem as a
                  resolution-independent SVG component with horizontal, stacked, and icon-only
                  lockups.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Official Emblem Reference + Vector SVG */}
            <Surface elevation="base" reticles padding="lg" className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                    Primary Emblem (SVG)
                  </span>
                  <span className="font-mono text-[11px] text-text-muted">1:1 Aspect</span>
                </div>
                <div className="my-10 flex items-center justify-center">
                  <HidigLogo variant="emblem" size="xl" />
                </div>
              </div>
              <div className="border-t border-border-hairline pt-4 flex items-center justify-between text-xs text-text-muted">
                <span>Geometric faceted star & laurel wreath</span>
                <span className="font-mono text-silver-light">HidigEmblem</span>
              </div>
            </Surface>

            {/* Lockup Matrix */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Surface elevation="base" padding="md" className="flex flex-col justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                  Horizontal Lockup (Header)
                </span>
                <div className="my-8 flex items-center">
                  <HidigLogo variant="horizontal" size="md" />
                </div>
                <p className="text-xs text-text-muted">
                  Used in primary navigation bar, footer identity, and documentation headers.
                </p>
              </Surface>

              <Surface elevation="base" padding="md" className="flex flex-col justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                  Stacked Lockup (Brand Plate)
                </span>
                <div className="my-6 flex justify-center">
                  <HidigLogo variant="stacked" size="md" showTagline />
                </div>
                <p className="text-xs text-text-muted">
                  Used on presentation covers, splash headers, and corporate stationery.
                </p>
              </Surface>

              <Surface elevation="light" padding="md" className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-light-muted">
                    Light Contrast Variant
                  </span>
                  <p className="mt-1 text-xs text-light-muted">
                    Used exclusively on selective light editorial contrast sections.
                  </p>
                </div>
                <HidigLogo variant="horizontal" size="md" tone="dark" />
              </Surface>
            </div>
          </div>
        </Container>
      </Section>

      {/* 02 // COLOR ARCHITECTURE */}
      <Section id="color-system" tone="primary" spacing="md" hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="02" label="Color Palette & Contrast Discipline" />
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="type-h1 text-text-primary max-w-2xl">
                Deep Corporate Navy Grounded by Architectural Silver
              </h2>
              <p className="max-w-md text-sm text-text-muted">
                Zero neon glows, zero decorative purple gradients. Click any swatch to copy its
                token value.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border-hairline bg-border-hairline sm:grid-cols-2 lg:grid-cols-5">
            {brandColors.map((color) => {
              const isCopied = copiedToken === color.token;
              return (
                <button
                  key={color.token}
                  type="button"
                  onClick={() => handleCopy(color.hex, color.token)}
                  className="group flex flex-col justify-between bg-bg-primary p-5 text-left transition-colors hover:bg-surface cursor-pointer"
                >
                  <div>
                    <div
                      className="h-16 w-full rounded-[2px] border border-border-strong"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-text-primary">
                        {color.name}
                      </span>
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                      )}
                    </div>
                    <p className="mt-1 font-mono text-xs text-silver-light">{color.hex}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-text-muted">{color.token}</p>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-text-muted">{color.role}</p>
                </button>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 03 // EDITORIAL TYPOGRAPHY */}
      <Section id="typography" tone="secondary" spacing="md" hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="03" label="Typography System" />
            <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="type-h1 text-text-primary">
                  Fluid Editorial Scale & Monospace Precision
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm text-text-muted">
                  <span className="text-text-primary font-medium">Space Grotesk</span> drives
                  architectural display headlines, <span className="text-text-primary font-medium">Inter</span>{' '}
                  anchors long-form legibility, and{' '}
                  <span className="text-text-primary font-medium">JetBrains Mono</span> indexes
                  technical structure.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 divide-y divide-border-hairline border-y border-border-hairline">
            {typographyScale.map((row) => (
              <div
                key={row.name}
                className="grid grid-cols-1 gap-6 py-7 lg:grid-cols-12 lg:items-baseline"
              >
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-text-primary">{row.name}</span>
                    <span className="font-mono text-[11px] text-silver border border-border-hairline px-2 py-0.5 rounded-[2px]">
                      {row.font}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-text-muted">
                    {row.size} · weight {row.weight} · tracking {row.tracking}
                  </p>
                  <p className="text-xs text-text-muted">{row.usage}</p>
                </div>

                <div className="lg:col-span-8">
                  <p className={`${row.className} text-text-primary`}>{row.sample}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 04 // LAYOUT, CONTAINERS & BREAKPOINTS */}
      <Section id="layout-grid" tone="light" spacing="md" hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="04" label="Selective Light Contrast // Layout & Breakpoints" tone="light" />
            <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="type-h1 text-light-ink">
                  Container Rhythm & Responsive Grid Architecture
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-light-muted">
                  Light sections are deployed selectively where high-contrast scanning improves
                  specification readability.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Spacing & Container Tokens */}
            <div className="lg:col-span-7">
              <Surface elevation="light" padding="md">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-light-muted">
                  Container & Vertical Section Tokens
                </h3>
                <div className="mt-5 divide-y divide-light-ink/10">
                  {spacingTokens.map((item) => (
                    <div
                      key={item.token}
                      className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <p className="text-sm font-medium text-light-ink">{item.name}</p>
                        <p className="text-xs text-light-muted">{item.usage}</p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-mono text-xs font-medium text-light-ink">{item.value}</p>
                        <p className="font-mono text-[11px] text-light-muted">{item.token}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Surface>
            </div>

            {/* Responsive Breakpoints */}
            <div className="lg:col-span-5">
              <Surface elevation="light" padding="md">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-light-muted">
                  Responsive Breakpoint Scale
                </h3>
                <div className="mt-5 divide-y divide-light-ink/10">
                  {breakpoints.map((bp) => (
                    <div key={bp.name} className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-6 w-10 items-center justify-center rounded-[2px] bg-light-ink font-mono text-[11px] font-medium text-white">
                          {bp.name}
                        </span>
                        <span className="text-sm text-light-muted">{bp.target}</span>
                      </div>
                      <span className="font-mono text-xs font-medium text-light-ink">
                        &ge; {bp.minWidth}
                      </span>
                    </div>
                  ))}
                </div>
              </Surface>
            </div>
          </div>

          {/* 12-Column Grid Visual */}
          <div className="mt-8">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-light-muted">
              12-Column Architectural Grid Reference
            </p>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
              {Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex h-11 items-center justify-center rounded-[2px] border border-light-ink/15 bg-white font-mono text-[11px] text-light-muted"
                >
                  {String(idx + 1).padStart(2, '0')}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 05 // BUTTONS & REUSABLE UI CONTROLS */}
      <Section id="components" tone="primary" spacing="md" hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="05" label="Interactive Controls & Surfaces" />
            <h2 className="mt-4 type-h1 text-text-primary">
              Reusable Button System & Surface Frames
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Button Variants */}
            <Surface elevation="base" reticles padding="lg" className="lg:col-span-7 space-y-8">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                  Button Variants
                </h3>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Primary Action
                  </Button>
                  <Button variant="secondary">Secondary Outline</Button>
                  <Button variant="subtle">Subtle Surface</Button>
                  <Button variant="ghost">Ghost Action</Button>
                </div>
              </div>

              <HairlineRule />

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                  Size Scale & Interactive States
                </h3>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button variant="primary" size="sm">
                    Small (sm)
                  </Button>
                  <Button variant="primary" size="md">
                    Default (md)
                  </Button>
                  <Button variant="primary" size="lg">
                    Large CTA (lg)
                  </Button>
                  <Button
                    variant="secondary"
                    isLoading={isLoadingDemo}
                    onClick={triggerLoadingPreview}
                  >
                    {isLoadingDemo ? 'Processing...' : 'Test Loading State'}
                  </Button>
                  <Button variant="subtle" disabled>
                    Disabled
                  </Button>
                </div>
              </div>
            </Surface>

            {/* Surface & Architecture Principles */}
            <div className="lg:col-span-5 space-y-5">
              <Surface elevation="elevated" reticles padding="md">
                <div className="flex items-start gap-3.5">
                  <Layers className="mt-0.5 h-5 w-5 shrink-0 text-silver-light" />
                  <div>
                    <h3 className="text-base font-medium text-text-primary">
                      Surface Elevation Hierarchy
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                      Layers step cleanly from <code className="font-mono text-xs text-silver-light">#071629</code>{' '}
                      canvas through <code className="font-mono text-xs text-silver-light">#10253F</code>{' '}
                      to <code className="font-mono text-xs text-silver-light">#142B45</code> with 1px
                      hairline borders instead of heavy drop shadows.
                    </p>
                  </div>
                </div>
              </Surface>

              <Surface elevation="subtle" padding="md">
                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-silver-light" />
                  <div>
                    <h3 className="text-base font-medium text-text-primary">
                      Accessible & Deterministic
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                      Keyboard focus rings, skip-to-content navigation, semantic landmarks, and
                      strict TypeScript props across every primitive.
                    </p>
                  </div>
                </div>
              </Surface>

              <Surface elevation="base" padding="md">
                <div className="flex items-start gap-3.5">
                  <Terminal className="mt-0.5 h-5 w-5 shrink-0 text-silver-light" />
                  <div>
                    <h3 className="text-base font-medium text-text-primary">
                      Phase 1 Boundary Note
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                      {boundariesPlaceholderNotice}
                    </p>
                  </div>
                </div>
              </Surface>
            </div>
          </div>
        </Container>
      </Section>

      {/* 06 // MOTION SYSTEM */}
      <Section id="motion" tone="secondary" spacing="md">
        <Container size="wide">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow index="06" label="Framer Motion Primitives" />
              <h2 className="mt-4 type-h1 text-text-primary">
                Restrained Architectural Motion
              </h2>
            </div>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              onClick={() => setMotionReplayKey((k) => k + 1)}
            >
              Replay Reveal Sequence
            </Button>
          </div>

          <StaggerGroup
            key={motionReplayKey}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            <StaggerItem>
              <Surface elevation="base" padding="md" className="h-full">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                  Reveal Primitive
                </span>
                <h3 className="mt-3 text-lg font-medium text-text-primary">
                  Single-Pass Viewport Entry
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  Uses cubic-bezier <code className="font-mono text-xs">[0.22, 1, 0.36, 1]</code>{' '}
                  with <code className="font-mono text-xs">once: true</code> so content never
                  re-flickers on scroll.
                </p>
              </Surface>
            </StaggerItem>

            <StaggerItem>
              <Surface elevation="base" padding="md" className="h-full">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                  Stagger Choreography
                </span>
                <h3 className="mt-3 text-lg font-medium text-text-primary">
                  70ms Cadence Delay
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  Structured sequences guide reading order without sluggish wait times or playful
                  bounce physics.
                </p>
              </Surface>
            </StaggerItem>

            <StaggerItem>
              <Surface elevation="base" padding="md" className="h-full">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                  Reduced Motion Guard
                </span>
                <h3 className="mt-3 text-lg font-medium text-text-primary">
                  OS Preference Respected
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  Wrapped in <code className="font-mono text-xs">MotionConfig reducedMotion=&quot;user&quot;</code>{' '}
                  plus CSS media query fallbacks.
                </p>
              </Surface>
            </StaggerItem>
          </StaggerGroup>
        </Container>
      </Section>
    </PageTransition>
  );
}

