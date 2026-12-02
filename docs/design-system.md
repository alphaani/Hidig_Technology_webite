# Dayah Technologies — Design System & Phase 1 Architecture

## 1. Monorepo Architecture

```
dayah-technologies/
├── client/                  # React 19 + TypeScript + Vite + Tailwind CSS v4
│   ├── public/
│   │   └── favicon.svg      # Faceted silver star emblem favicon
│   └── src/
│       ├── components/
│       │   ├── brand/       # DayahLogo & DayahEmblem vector components
│       │   ├── layout/      # Navbar (mega-menu + mobile drawer), Footer, RootLayout
│       │   ├── motion/      # Reveal, StaggerGroup, HairlineRule, PageTransition
│       │   └── ui/          # Button, LinkButton, Container, Section, Eyebrow, Surface
│       ├── config/          # Primary nav links, 12 service domains, footer links
│       ├── lib/             # cn(), motion presets, typed design tokens
│       ├── pages/           # DesignSystemPage, PhaseStubPage, NotFoundPage
│       ├── routes/          # AppRouter
│       └── styles/          # tokens.css & index.css
├── server/                  # Express + TypeScript REST API (Phase 3+)
├── prisma/                  # PostgreSQL schema & migrations (Phase 3+)
├── docker/                  # Containerization configs (Phase 5)
└── docs/                    # Architecture & Design System documentation
```

## 2. Color System

| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--color-bg-primary` | `#071629` | Primary canvas & hero backdrop |
| `--color-bg-secondary` | `#0B1D32` | Alternating editorial bands & footer |
| `--color-surface` | `#10253F` | Standard structural containers |
| `--color-surface-elevated` | `#142B45` | Elevated panels & active menus |
| `--color-silver` | `#C0C6CE` | Primary metallic accent & indices |
| `--color-silver-light` | `#E1E5EA` | Focus rings, highlights, active borders |
| `--color-white` | `#F8FAFC` | Headings & primary CTA surface |
| `--color-text-muted` | `#9BAEC3` | Body copy & metadata |
| `--color-accent` | `#D4DCE5` | Secondary silver highlights |
| `--color-border` | `rgba(192, 198, 206, 0.14)` | 1px structural hairlines |

Selective light editorial sections use `--color-light-bg` (`#F4F6F9`) and `--color-light-ink` (`#071629`) only where high-contrast scanning improves legibility.

## 3. Typography Rules

- **Display (`--font-display`)**: `Space Grotesk` — tight architectural tracking (`-0.02em` to `-0.035em`), fluid `clamp()` sizing.
- **Body (`--font-sans`)**: `Inter` — 16px base, `1.65` line-height for effortless reading.
- **Technical Index (`--font-mono`)**: `JetBrains Mono` — uppercase tracked eyebrows (`0.14em`), indices, and token specs.

## 4. Layout, Containers & Breakpoints

- **Containers**: `narrow` (`768px`), `default` (`1240px`), `wide` (`1400px`), `full`.
- **Breakpoints**: `xs` (480px), `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px), `2xl` (1440px).

## 5. Brand Mark (`DayahLogo`)

Vectorized directly from the official Dayah Technologies silver 5-pointed faceted star and crossed laurel emblem (`src/components/brand/DayahLogo.tsx`) with `emblem`, `horizontal`, and `stacked` variants across `xs`–`xl` sizes and `silver` / `monochrome` / `dark` tones.

## 6. Motion Discipline

All Framer Motion primitives in `src/components/motion/MotionPrimitives.tsx` use the `[0.22, 1, 0.36, 1]` architectural easing curve, single-pass `whileInView` (`once: true`), and honor `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`.

