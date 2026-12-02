export type ProjectCategory =
  | 'Software Systems'
  | 'Mobile Applications'
  | 'Websites'
  | 'Creative Designs'
  | 'AI & Technology';

export type ProjectMockupVariant =
  | 'enterprise-portal'
  | 'commerce-platform'
  | 'mobile-operations'
  | 'security-telemetry'
  | 'design-system'
  | 'brand-identity';

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  industry: string;
  projectType: string;
  dateLabel: string;
  isDemoShowcase: boolean;
  featured: boolean;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
  deliverables: string[];
  mockupVariant: ProjectMockupVariant;
  coverImageUrl?: string;
  galleryUrls?: string[];
  externalUrl?: string;
}

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Software Systems',
  'Mobile Applications',
  'Websites',
  'Creative Designs',
  'AI & Technology',
];

/**
 * Reference architectures and studio showcases demonstrating HIDIG Technologies'
 * capabilities across the 5 portfolio categories. Easily managed via /admin.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: 'university-academic-management-architecture',
    title: 'Academic & Student Records System Architecture',
    category: 'Software Systems',
    industry: 'Higher Education & Institutions',
    projectType: 'Institutional Management Platform',
    dateLabel: 'Sample Concept',
    isDemoShowcase: true,
    featured: true,
    shortDescription:
      'Comprehensive academic records, course registration, student fee ledger, and role-based faculty portal engineered for higher education workflows.',
    overview:
      'A modular institutional software architecture designed to unify admissions, student enrollment, grading workflows, and finance reporting under strict role-based permissions.',
    challenge:
      'Academic institutions often manage admissions, transcripts, and fee balances across disconnected spreadsheets, slowing down student services and audits.',
    solution:
      'Structured a normalized PostgreSQL database paired with a clean React + TypeScript administrative portal and verifiable audit logs.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    deliverables: [
      'Registrar & student self-service portal',
      'Academic transcript & enrollment workflow',
      'Role-based access & audit logging',
    ],
    mockupVariant: 'enterprise-portal',
  },
  {
    slug: 'booking-and-field-mobile-companion',
    title: 'Service Booking & Mobile Companion App',
    category: 'Mobile Applications',
    industry: 'Commercial & Education Services',
    projectType: 'Cross-Platform Android & iOS App',
    dateLabel: 'Sample Concept',
    isDemoShowcase: true,
    featured: true,
    shortDescription:
      'Cross-platform Android and iOS application enabling real-time service bookings, status notifications, and mobile field updates.',
    overview:
      'A unified mobile experience engineered to connect customers and field staff directly with central web operations in real time.',
    challenge:
      'Manual phone bookings and paper job sheets lead to scheduling conflicts and delayed customer updates.',
    solution:
      'Built an intuitive mobile interface synchronized via REST APIs with automated validation and central dashboard management.',
    technologies: ['Flutter', 'TypeScript', 'REST API', 'PostgreSQL', 'Docker'],
    deliverables: [
      'Android & iOS booking experience',
      'Real-time status synchronization',
      'Central management console',
    ],
    mockupVariant: 'mobile-operations',
  },
  {
    slug: 'corporate-institutional-web-platform',
    title: 'Corporate & E-Commerce Web Platform',
    category: 'Websites',
    industry: 'Business & Retail',
    projectType: 'Custom Web & Portal Solution',
    dateLabel: 'Sample Concept',
    isDemoShowcase: true,
    featured: true,
    shortDescription:
      'High-speed corporate website and digital storefront featuring structured catalog search, inquiry routing, and CMS-driven content management.',
    overview:
      'A responsive web platform built for clarity, fast mobile performance, search engine visibility, and effortless staff updates.',
    challenge:
      'Generic website templates load slowly on mobile networks and lack clean administrative workflows for updating catalogs and announcements.',
    solution:
      'Engineered a code-split React and Tailwind CSS frontend backed by a secure REST API and admin content portal.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    deliverables: [
      'Responsive corporate & catalog pages',
      'Search & inquiry capture pipeline',
      'Administrative CMS portal',
    ],
    mockupVariant: 'commerce-platform',
  },
  {
    slug: 'architectural-3d-brand-visualization-suite',
    title: 'Architectural 3D Visualization & Brand Kit',
    category: 'Creative Designs',
    industry: 'Architecture & Corporate Identity',
    projectType: '3D Modeling, Interior & Brand System',
    dateLabel: 'Studio Design Showcase',
    isDemoShowcase: true,
    featured: false,
    shortDescription:
      'Integrated spatial visualization, interior material concepts, geometric brand identity, and executive presentation collateral.',
    overview:
      'Demonstrates HIDIG Technologies’ Creative & Design Solutions practice combining architectural visualization with corporate brand systems.',
    challenge:
      'Property and corporate initiatives need clear 3D visuals and cohesive presentation decks to win stakeholder confidence.',
    solution:
      'Delivered precision 3D elevations, coordinated interior palettes, scalable vector marks, and executive slide templates.',
    technologies: ['3D Modeling', 'Rendering', 'Figma', 'Vector Systems', 'Motion Graphics'],
    deliverables: [
      'Exterior & interior 3D visual renders',
      'Corporate identity & vector guidelines',
      'Executive visual presentation deck',
    ],
    mockupVariant: 'brand-identity',
  },
  {
    slug: 'intelligent-inquiry-triage-automation',
    title: 'AI Inquiry Triage & Security Monitoring Suite',
    category: 'AI & Technology',
    industry: 'Enterprise Operations & Security',
    projectType: 'AI Automation & Cybersecurity Baseline',
    dateLabel: 'Sample Concept',
    isDemoShowcase: true,
    featured: false,
    shortDescription:
      'Automated customer inquiry routing, structured AI assistant workflows, and hardened API/network security controls.',
    overview:
      'Combines practical workflow automation and AI integration with strict input validation, rate limiting, and security monitoring.',
    challenge:
      'High inquiry volumes and fragmented support channels slow down response times while exposing web forms to spam.',
    solution:
      'Implemented automated classification, email notifications, rate-limited APIs, and hardened security headers.',
    technologies: ['Python', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Security Audits'],
    deliverables: [
      'Automated inquiry classification pipeline',
      'Rate-limited & hardened REST endpoints',
      'Admin status & audit dashboard',
    ],
    mockupVariant: 'security-telemetry',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
