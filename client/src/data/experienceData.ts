export interface CapabilityDomain {
  index: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const experienceCapabilities: CapabilityDomain[] = [
  {
    index: '01',
    title: 'University Management Systems',
    summary:
      'Structured academic platforms supporting admissions workflows, student records, course registration, fee tracking, and faculty portals.',
    highlights: ['Role-based student & registrar portals', 'Academic record integrity & reporting'],
  },
  {
    index: '02',
    title: 'Business Software Development',
    summary:
      'Custom internal systems covering inventory, invoicing, multi-branch operations, staff approvals, and clear management reports.',
    highlights: ['Tailored workflow automation', 'Fast, structured company records'],
  },
  {
    index: '03',
    title: 'Mobile & Web Applications',
    summary:
      'Responsive websites and Android/iOS mobile apps connected smoothly so customers and staff stay up to date.',
    highlights: ['Websites & mobile apps synchronized', 'Easy-to-use responsive screens'],
  },
  {
    index: '04',
    title: 'Database Management',
    summary:
      'Reliable database organization, fast search performance, clean migrations, and automated backup care for growing records.',
    highlights: ['Safe, accurate record storage', 'Regular backup & recovery readiness'],
  },
  {
    index: '05',
    title: 'Digital Platforms',
    summary:
      'Public-facing corporate websites, e-commerce catalogs, service booking portals, and CMS-managed organizational hubs.',
    highlights: ['Admin-managed content updates', 'Search-ready semantic structure'],
  },
  {
    index: '06',
    title: 'Creative & Design Projects',
    summary:
      'Architectural visualizations, 3D modeling, interior concepts, motion graphics, and corporate brand systems crafted in-house.',
    highlights: ['3D rendering & spatial design', 'Brand identity & visual storytelling'],
  },
];

export interface WhyChoosePoint {
  index: string;
  title: string;
  description: string;
}

export const whyChooseHidigPoints: WhyChoosePoint[] = [
  {
    index: '01',
    title: 'Experienced Development Team',
    description:
      'Engineers and designers with hands-on capability across enterprise software, academic portals, mobile apps, and infrastructure.',
  },
  {
    index: '02',
    title: 'Practical Technology Solutions',
    description:
      'We focus on solving real operational bottlenecks with maintainable tools rather than over-engineered complexity.',
  },
  {
    index: '03',
    title: 'Creative and Modern Designs',
    description:
      'In-house UI/UX, brand identity, 3D modeling, and motion craft ensure technology looks as strong as it performs.',
  },
  {
    index: '04',
    title: 'Customer-Focused Approach',
    description:
      'Every architecture starts by listening closely to your institutional goals, constraints, and day-to-day users.',
  },
  {
    index: '05',
    title: 'Reliable Technical Support',
    description:
      'Accountable post-launch maintenance, workstation support, networking care, and continuous system updates.',
  },
  {
    index: '06',
    title: 'Commitment to Quality and Innovation',
    description:
      'Clean TypeScript codebases, security-first engineering, and modern workflows built to serve clients long-term.',
  },
];

export interface CoreValueItem {
  index: string;
  title: string;
  description: string;
}

export const hidigValues: CoreValueItem[] = [
  {
    index: '01',
    title: 'Innovation',
    description: 'Applying modern engineering and thoughtful digital tools to unlock practical progress.',
  },
  {
    index: '02',
    title: 'Professionalism',
    description: 'Clear communication, disciplined delivery standards, and accountability at every milestone.',
  },
  {
    index: '03',
    title: 'Creativity',
    description: 'Blending technical architecture with refined visual design, 3D craft, and storytelling.',
  },
  {
    index: '04',
    title: 'Reliability',
    description: 'Building resilient software, networks, and support practices that clients can depend on.',
  },
  {
    index: '05',
    title: 'Teamwork',
    description: 'Collaborating closely across developers, designers, infrastructure engineers, and clients.',
  },
  {
    index: '06',
    title: 'Continuous Learning',
    description: 'Constantly sharpening technical craft as software, security, and design standards evolve.',
  },
];
