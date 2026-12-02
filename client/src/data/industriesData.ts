export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  headline: string;
  summary: string;
  challengesSolved: string[];
  recommendedServices: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: 'education',
    index: '01',
    name: 'Education',
    headline: 'Digital learning platforms & institutional management.',
    summary:
      'We build student information portals, digital admissions workflows, learning management systems, and reliable campus connectivity for schools, universities, and training centers.',
    challengesSolved: [
      'Fragmented student records and manual enrollment paperwork',
      'Unreliable access to coursework and academic announcements',
    ],
    recommendedServices: ['Web Development', 'Software Development', 'Networking & Infrastructure'],
  },
  {
    id: 'healthcare',
    index: '02',
    name: 'Healthcare',
    headline: 'Secure patient portals & streamlined clinical coordination.',
    summary:
      'From appointment scheduling portals to internal clinic management systems, we prioritize patient privacy, clean usability for medical staff, and dependable uptime.',
    challengesSolved: [
      'Slow manual patient intake and appointment coordination',
      'Strict access-control and data protection requirements',
    ],
    recommendedServices: ['Software Development', 'UI/UX & Product Design', 'Cybersecurity'],
  },
  {
    id: 'retail',
    index: '03',
    name: 'Retail',
    headline: 'Modern commerce platforms & unified inventory visibility.',
    summary:
      'We help retail and wholesale businesses launch fast online storefronts, synchronize multi-branch stock levels, and streamline customer fulfillment.',
    challengesSolved: [
      'Disconnected online catalogs and physical store inventory',
      'Slow mobile shopping experiences hurting conversion',
    ],
    recommendedServices: ['Web Development', 'Mobile Application Development', 'Digital Marketing'],
  },
  {
    id: 'finance',
    index: '04',
    name: 'Finance',
    headline: 'Audit-ready systems engineered around security and trust.',
    summary:
      'Financial institutions and fintech teams rely on strict validation, transparent audit trails, hardened APIs, and resilient cloud architecture.',
    challengesSolved: [
      'High security expectations and strict role-based access controls',
      'Need for verifiable transaction and activity logging',
    ],
    recommendedServices: ['Cybersecurity', 'Software Development', 'Cloud & DevOps'],
  },
  {
    id: 'logistics',
    index: '05',
    name: 'Logistics',
    headline: 'Real-time dispatch, fleet tracking & warehouse workflows.',
    summary:
      'Custom web portals and field mobile apps that connect warehouse teams, dispatchers, and delivery personnel with live operational visibility.',
    challengesSolved: [
      'Delayed shipment status updates across field and office teams',
      'Manual route, manifest, and proof-of-delivery tracking',
    ],
    recommendedServices: ['Software Development', 'Mobile Application Development', 'AI & Automation'],
  },
  {
    id: 'real-estate',
    index: '06',
    name: 'Real Estate',
    headline: 'Property showcases, tenant portals & lead management.',
    summary:
      'Interactive property search platforms, tenant maintenance portals, and structured CRM inquiry workflows tailored for agencies and developers.',
    challengesSolved: [
      'Static property listings that fail to capture qualified inquiries',
      'Manual lease, maintenance, and client follow-up tracking',
    ],
    recommendedServices: ['Web Development', 'Branding & Graphic Design', 'Digital Marketing'],
  },
  {
    id: 'hospitality',
    index: '07',
    name: 'Hospitality',
    headline: 'Direct booking experiences & dependable guest infrastructure.',
    summary:
      'Polished digital platforms for hotels and hospitality groups combined with resilient on-premise networking and seamless guest booking journeys.',
    challengesSolved: [
      'Over-reliance on third-party aggregators for reservations',
      'Inconsistent property Wi-Fi and internal operational connectivity',
    ],
    recommendedServices: ['Web Development', 'UI/UX & Product Design', 'Networking & Infrastructure'],
  },
  {
    id: 'government-ngos',
    index: '08',
    name: 'Government and NGOs',
    headline: 'Transparent public portals & program reporting systems.',
    summary:
      'Accessible public information portals, beneficiary data systems, and secure reporting tools designed for accountability and broad device compatibility.',
    challengesSolved: [
      'Manual field reporting and slow program impact aggregation',
      'Accessibility and low-bandwidth usability requirements',
    ],
    recommendedServices: ['Software Development', 'IT Solutions & Consulting', 'Cybersecurity'],
  },
  {
    id: 'startups',
    index: '09',
    name: 'Startups',
    headline: 'From initial product strategy to scalable MVP & growth.',
    summary:
      'We partner with founders to validate product architecture, craft distinctive brand and UI systems, and ship clean, extensible software ready for real users.',
    challengesSolved: [
      'Over-engineered prototypes or fragile codebases that cannot scale',
      'Need for cohesive branding, UX, and engineering under one team',
    ],
    recommendedServices: ['UI/UX & Product Design', 'Software Development', 'Branding & Graphic Design'],
  },
  {
    id: 'professional-services',
    index: '10',
    name: 'Professional Services',
    headline: 'Client portals, workflow automation & authoritative brand presence.',
    summary:
      'Consulting firms, legal practices, and agencies use our custom client portals, automated intake systems, and refined corporate websites to elevate client service.',
    challengesSolved: [
      'Time-consuming client onboarding and document exchange',
      'Outdated web presence that undersells firm expertise',
    ],
    recommendedServices: ['Web Development', 'AI & Automation', 'Technical Support & Maintenance'],
  },
];

