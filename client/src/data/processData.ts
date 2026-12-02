export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  activities: string[];
  deliverable: string;
}

export const processStages: ProcessStage[] = [
  {
    step: '01',
    title: 'Discovery',
    summary:
      "Understand the client's goals, business operations, technical constraints, and core challenges.",
    activities: [
      'Stakeholder interviews and workflow mapping',
      'Existing systems and infrastructure audit',
      'Identification of bottlenecks and success criteria',
    ],
    deliverable: 'Discovery Brief & Requirements Baseline',
  },
  {
    step: '02',
    title: 'Strategy',
    summary: 'Define the technical solution, system architecture, project scope, and delivery roadmap.',
    activities: [
      'Database, API, and infrastructure architecture planning',
      'Technology stack selection and risk assessment',
      'Phased milestone and delivery timeline definition',
    ],
    deliverable: 'Architecture Specification & Roadmap',
  },
  {
    step: '03',
    title: 'Design',
    summary: 'Create intuitive user experiences, wireframes, and cohesive visual systems.',
    activities: [
      'Information architecture and user flow modeling',
      'High-contrast UI design and responsive layouts',
      'Interactive prototype validation prior to engineering',
    ],
    deliverable: 'Design System & Interactive Prototypes',
  },
  {
    step: '04',
    title: 'Development',
    summary: 'Build reliable, scalable, and secure software using clean modular engineering.',
    activities: [
      'Type-safe frontend and REST API engineering',
      'Relational database modeling and migrations',
      'Security controls, input validation, and version control',
    ],
    deliverable: 'Production-Structured Application Codebase',
  },
  {
    step: '05',
    title: 'Testing',
    summary: 'Validate performance, functionality, security boundaries, and cross-device usability.',
    activities: [
      'End-to-end user flow and edge-case verification',
      'Responsive testing across mobile, tablet, and desktop',
      'Security header, validation, and performance profiling',
    ],
    deliverable: 'QA Sign-Off & Readiness Checklist',
  },
  {
    step: '06',
    title: 'Deployment',
    summary: 'Launch the solution cleanly and configure resilient production infrastructure.',
    activities: [
      'Containerized deployment, SSL, and DNS/CDN setup',
      'Database migration and automated backup configuration',
      'Team handover and administrative training',
    ],
    deliverable: 'Live Production Environment & Handover Docs',
  },
  {
    step: '07',
    title: 'Support',
    summary: 'Provide ongoing maintenance, monitoring, security updates, and continuous improvements.',
    activities: [
      'Uptime, performance, and error monitoring',
      'Scheduled security patches and dependency updates',
      'Iterative enhancements as business needs evolve',
    ],
    deliverable: 'Ongoing Stewardship & SLA Support',
  },
];

export interface CompanyValue {
  index: string;
  title: string;
  description: string;
}

export const companyValues: CompanyValue[] = [
  {
    index: '01',
    title: 'Client-Focused Solutions',
    description:
      'Every architecture decision starts with your operational reality and business outcomes—never forced templates.',
  },
  {
    index: '02',
    title: 'Quality Engineering',
    description:
      'Strict TypeScript, clean separation of concerns, and maintainable modular codebases built to endure beyond launch.',
  },
  {
    index: '03',
    title: 'Scalable Architecture',
    description:
      'Relational data models, containerized deployments, and clean APIs designed to grow alongside your organization.',
  },
  {
    index: '04',
    title: 'Security-Focused Development',
    description:
      'Validation, role-based access, secure authentication, and hardened infrastructure integrated from day one.',
  },
  {
    index: '05',
    title: 'Transparent Communication',
    description:
      'Clear milestones, honest technical trade-offs, and direct visibility into project progress at every phase.',
  },
  {
    index: '06',
    title: 'Reliable Ongoing Support',
    description:
      'We stay accountable after launch with structured maintenance, monitoring, and responsive technical stewardship.',
  },
];

export interface TechStackGroup {
  layer: string;
  description: string;
  items: string[];
}

export const technologyStackGroups: TechStackGroup[] = [
  {
    layer: 'Frontend & Product Design',
    description: 'Accessible, responsive interfaces and component systems.',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
  },
  {
    layer: 'Backend & Data Engineering',
    description: 'Modular REST APIs, relational data integrity, and automation.',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Python'],
  },
  {
    layer: 'Mobile & Cross-Platform',
    description: 'Native-grade business and customer mobile experiences.',
    items: ['Flutter', 'TypeScript', 'RESTful Sync'],
  },
  {
    layer: 'Infrastructure & Delivery',
    description: 'Reproducible environments, version control, and edge delivery.',
    items: ['Docker', 'Cloud Platforms', 'Git', 'Cloudflare'],
  },
];

