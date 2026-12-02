export type InsightCategory =
  | 'Technology'
  | 'Software Development'
  | 'Digital Transformation'
  | 'Business Automation'
  | 'Cybersecurity'
  | 'UI/UX'
  | 'AI'
  | 'IT Infrastructure';

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  readingTime: string;
  publishedLabel: string;
  authorRole: string;
  featured: boolean;
  isSampleContent: boolean;
  excerpt: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

export const insightCategories: Array<'All' | InsightCategory> = [
  'All',
  'Software Development',
  'Digital Transformation',
  'Cybersecurity',
  'UI/UX',
  'Business Automation',
  'IT Infrastructure',
  'AI',
  'Technology',
];

export const insightsData: InsightArticle[] = [
  {
    slug: 'designing-scalable-business-systems-beyond-spreadsheets',
    title: 'Designing Scalable Business Systems Beyond Fragmented Spreadsheets',
    category: 'Software Development',
    readingTime: '5 min read',
    publishedLabel: 'Sample Editorial // Manageable via Admin',
    authorRole: 'HIDIG Engineering Architecture Team',
    featured: true,
    isSampleContent: true,
    excerpt:
      'Why growing organizations outgrow disconnected spreadsheets—and how modular relational databases and role-based web portals restore operational clarity.',
    sections: [
      {
        heading: 'Where Manual Workflows Break Down',
        paragraphs: [
          'Spreadsheets are indispensable in the early stages of a business, but as teams expand across branches and departments, version conflicts, accidental overwrites, and missing audit trails quickly erode trust in operational numbers.',
          'When leadership must wait days for manual reconciliation before making routine inventory or staffing decisions, software friction becomes an operational bottleneck.',
        ],
      },
      {
        heading: 'Architectural Principles for Custom Systems',
        paragraphs: [
          'A dependable business system begins with a normalized PostgreSQL data model, clear role-based permissions, and server-side validation so bad data cannot enter the ledger.',
          'By separating frontend interfaces from modular REST APIs, organizations gain a foundation that supports web dashboards today and mobile field apps tomorrow without rebuilding from scratch.',
        ],
      },
    ],
  },
  {
    slug: 'security-by-architecture-in-modern-web-platforms',
    title: 'Security by Architecture: Essential Protections for Corporate Web Platforms',
    category: 'Cybersecurity',
    readingTime: '4 min read',
    publishedLabel: 'Sample Editorial // Manageable via Admin',
    authorRole: 'HIDIG Security & Infrastructure Practice',
    featured: false,
    isSampleContent: true,
    excerpt:
      'From HTTP-only session cookies and schema validation to rate limiting and ORM parameterization, practical defenses every business system requires.',
    sections: [
      {
        heading: 'Treating Security as Structural Design',
        paragraphs: [
          'Security cannot be bolted onto a finished website the week before launch. Every form, authentication flow, and file upload endpoint introduces clear trust boundaries that must be engineered deliberately.',
        ],
      },
      {
        heading: 'Core Baseline Controls',
        paragraphs: [
          'Strong password hashing, strict CORS policies, input sanitization with Zod, rate limiting on authentication and contact routes, and clean separation between public and administrative surfaces dramatically reduce common attack surfaces.',
        ],
      },
    ],
  },
  {
    slug: 'practical-process-automation-without-hype',
    title: 'Practical Business Automation: Connecting Workflows Before Adding AI',
    category: 'Business Automation',
    readingTime: '4 min read',
    publishedLabel: 'Sample Editorial // Manageable via Admin',
    authorRole: 'HIDIG Product & Automation Team',
    featured: false,
    isSampleContent: true,
    excerpt:
      'How structured APIs, clean data schemas, and targeted AI integration create measurable operational speed without fragile black-box tooling.',
    sections: [
      {
        heading: 'Foundation Before Intelligence',
        paragraphs: [
          'Intelligent automation performs best on top of clean, structured workflows. Before introducing AI classification or summarization, organizations benefit enormously from unifying intake forms, database records, and notification triggers.',
        ],
      },
      {
        heading: 'Keeping Humans in Control',
        paragraphs: [
          'We design automation with explicit approval checkpoints, clear status tracking, and auditable logs so teams stay confident in every automated outcome.',
        ],
      },
    ],
  },
  {
    slug: 'why-design-systems-accelerate-product-delivery',
    title: 'Why Architectural Design Systems Accelerate Software Delivery',
    category: 'UI/UX',
    readingTime: '4 min read',
    publishedLabel: 'Sample Editorial // Manageable via Admin',
    authorRole: 'HIDIG UI/UX Design Studio',
    featured: false,
    isSampleContent: true,
    excerpt:
      'Establishing shared typography, contrast tokens, and reusable interaction primitives eliminates visual drift and speeds up engineering execution.',
    sections: [
      {
        heading: 'Consistency Builds Brand Trust',
        paragraphs: [
          'When buttons, navigation patterns, spacing rhythm, and form feedback behave predictably across an entire platform, users learn the interface once and trust the organization behind it.',
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightsData.find((article) => article.slug === slug);
}

