/**
 * HIDIG Technologies — Brand Design System Tokens
 * Programmatic reference synchronized with src/styles/tokens.css
 */

export const brandColors = [
  {
    name: 'Primary Background',
    token: '--color-bg-primary',
    hex: '#071629',
    role: 'Primary canvas, hero surfaces, deep architectural backdrop',
  },
  {
    name: 'Secondary Background',
    token: '--color-bg-secondary',
    hex: '#0B1D32',
    role: 'Alternating editorial sections, navigation header bar',
  },
  {
    name: 'Surface',
    token: '--color-surface',
    hex: '#10253F',
    role: 'Structural panels, interactive containers, code & spec blocks',
  },
  {
    name: 'Elevated Surface',
    token: '--color-surface-elevated',
    hex: '#142B45',
    role: 'Mega-menus, dropdowns, active panels, elevated controls',
  },
  {
    name: 'Silver',
    token: '--color-silver',
    hex: '#C0C6CE',
    role: 'Primary metallic accent, index markers, icon strokes',
  },
  {
    name: 'Light Silver',
    token: '--color-silver-light',
    hex: '#E1E5EA',
    role: 'High-emphasis metallic highlights, focus rings, active rules',
  },
  {
    name: 'White',
    token: '--color-white',
    hex: '#F8FAFC',
    role: 'Primary headlines, high-contrast prose, primary button surface',
  },
  {
    name: 'Muted Text',
    token: '--color-text-muted',
    hex: '#9BAEC3',
    role: 'Supporting body copy, metadata, secondary labels',
  },
  {
    name: 'Accent',
    token: '--color-accent',
    hex: '#D4DCE5',
    role: 'Interactive states, subtle dividers, emblem highlights',
  },
  {
    name: 'Hairline Border',
    token: '--color-border',
    hex: 'rgba(192, 198, 206, 0.14)',
    role: '1px structural grid lines, panel borders, section dividers',
  },
] as const;

export const typographyScale = [
  {
    name: 'Display XL',
    className: 'type-display-xl',
    font: 'Space Grotesk',
    size: 'clamp(2.5rem, 4.8vw + 1rem, 4.75rem)',
    weight: '600',
    tracking: '-0.035em',
    usage: 'Hero headline & flagship editorial statements',
    sample: 'Technology. Designed to Move Your Business Forward.',
  },
  {
    name: 'Display LG',
    className: 'type-display-lg',
    font: 'Space Grotesk',
    size: 'clamp(2rem, 3.6vw + 0.85rem, 3.5rem)',
    weight: '600',
    tracking: '-0.03em',
    usage: 'Page introductions & full-bleed call-to-action headlines',
    sample: 'We turn complex ideas into practical technology.',
  },
  {
    name: 'Heading 1',
    className: 'type-h1',
    font: 'Space Grotesk',
    size: 'clamp(1.875rem, 2.6vw + 0.85rem, 2.75rem)',
    weight: '600',
    tracking: '-0.025em',
    usage: 'Section titles & primary architectural headings',
    sample: 'Engineering Reliable Digital Foundations',
  },
  {
    name: 'Heading 2',
    className: 'type-h2',
    font: 'Space Grotesk',
    size: 'clamp(1.5rem, 1.8vw + 0.8rem, 2.125rem)',
    weight: '600',
    tracking: '-0.02em',
    usage: 'Sub-sections, service category headers, case study titles',
    sample: 'Custom Business Systems & Cloud Architecture',
  },
  {
    name: 'Heading 3',
    className: 'type-h3',
    font: 'Space Grotesk',
    size: 'clamp(1.25rem, 1vw + 0.75rem, 1.5rem)',
    weight: '600',
    tracking: '-0.015em',
    usage: 'Panel headings, process stages, feature titles',
    sample: 'Security-Focused Engineering',
  },
  {
    name: 'Body Large',
    className: 'text-lg leading-relaxed',
    font: 'Inter',
    size: '1.125rem (18px)',
    weight: '400',
    tracking: '0em',
    usage: 'Lead paragraphs & executive summaries',
    sample:
      'HIDIG Technologies partners with businesses, institutions, and organizations to architect scalable software, secure infrastructure, and enduring digital products.',
  },
  {
    name: 'Body Default',
    className: 'text-base leading-relaxed',
    font: 'Inter',
    size: '1rem (16px)',
    weight: '400',
    tracking: '0em',
    usage: 'Standard copy, descriptions, documentation, form labels',
    sample:
      'Every engagement follows a disciplined lifecycle from discovery and technical strategy through deployment and long-term maintenance.',
  },
  {
    name: 'Technical Eyebrow',
    className: 'type-eyebrow',
    font: 'JetBrains Mono',
    size: '0.75rem (12px)',
    weight: '500',
    tracking: '0.14em',
    usage: 'Section indices, system tags, specification labels',
    sample: '01 // ARCHITECTURAL DESIGN SYSTEM',
  },
] as const;

export const spacingTokens = [
  { name: 'Container Narrow', token: '--container-narrow', value: '768px (48rem)', usage: 'Long-form insights, legal docs, centered editorial' },
  { name: 'Container Default', token: '--container-default', value: '1240px (77.5rem)', usage: 'Standard page grid and content bands' },
  { name: 'Container Wide', token: '--container-wide', value: '1400px (87.5rem)', usage: 'Header navigation, wide architectural showcases' },
  { name: 'Section SM', token: '--space-section-sm', value: 'clamp(3rem, 5vw, 4.5rem)', usage: 'Compact utility & transition bands' },
  { name: 'Section MD', token: '--space-section-md', value: 'clamp(4.5rem, 7vw, 6.5rem)', usage: 'Standard editorial sections' },
  { name: 'Section LG', token: '--space-section-lg', value: 'clamp(6rem, 9vw, 8.5rem)', usage: 'Hero, flagship CTA, major narrative pauses' },
] as const;

export const breakpoints = [
  { name: 'xs', minWidth: '480px', target: 'Large mobile phones' },
  { name: 'sm', minWidth: '640px', target: 'Small tablets & landscape phones' },
  { name: 'md', minWidth: '768px', target: 'Tablets (2-column split grids)' },
  { name: 'lg', minWidth: '1024px', target: 'Laptops (full desktop navigation)' },
  { name: 'xl', minWidth: '1280px', target: 'Desktops (default 1240px container)' },
  { name: '2xl', minWidth: '1440px', target: 'Large displays (wide 1400px framing)' },
] as const;

