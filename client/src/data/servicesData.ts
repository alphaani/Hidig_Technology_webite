import type { LucideIcon } from 'lucide-react';
import {
  Bot,
  Camera,
  Code2,
  Globe,
  MonitorCheck,
  Palette,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

export type ServiceCategory =
  | 'Core Engineering & Design'
  | 'Infrastructure & Security'
  | 'Growth & Automation';

export interface ServiceItem {
  index: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  intro: string;
  problemSolved: string;
  whatWeProvide: string[];
  keyFeatures: string[];
  benefits: string[];
  technologies: string[];
  faqs: Array<{ question: string; answer: string }>;
  icon: LucideIcon;
}

export const servicesData: ServiceItem[] = [
  {
    index: '01',
    slug: 'software-development',
    title: 'Software Development',
    category: 'Core Engineering & Design',
    shortDescription:
      'Custom software, business management systems, enterprise solutions, database systems and automation software.',
    intro:
      'We build dependable software tailored to how your business, university, or institution actually operates—eliminating manual paperwork and disconnected spreadsheets.',
    problemSolved:
      'Generic software forces organizations to change their workflows or maintain multiple manual files. Custom systems centralize records, approvals, and reporting in one secure platform.',
    whatWeProvide: [
      'Custom business management and ERP software',
      'Institutional & university management systems',
      'Relational database architecture and data migration',
      'Automated reporting and internal workflow tools',
    ],
    keyFeatures: [
      'Role-based access control for staff and administrators',
      'Clean REST APIs and normalized PostgreSQL databases',
      'Audit logs and exportable operational reports',
      'Modular codebase designed for long-term expansion',
    ],
    benefits: [
      'Full ownership of your system and operational data',
      'Eliminates duplicate entry and reconciliation errors',
      'Adapts smoothly as your organization expands',
    ],
    technologies: ['TypeScript', 'Node.js', 'Express', 'React', 'PostgreSQL', 'Prisma', 'Python'],
    faqs: [
      {
        question: 'Can you build software around our existing institutional rules?',
        answer:
          'Yes. We begin every engagement by mapping your exact departmental workflows, permissions, and reporting rules before writing code.',
      },
      {
        question: 'Can new software integrate with existing databases or accounting tools?',
        answer:
          'Yes. We design clean API layers and structured import/export adapters to connect with your existing infrastructure.',
      },
    ],
    icon: Code2,
  },
  {
    index: '02',
    slug: 'web-development',
    title: 'Web Development',
    category: 'Core Engineering & Design',
    shortDescription:
      'Business websites, e-commerce platforms, web applications, portals and custom website solutions.',
    intro:
      'Modern, fast, and accessible websites and web portals crafted to represent serious institutions, universities, government initiatives, and commercial brands.',
    problemSolved:
      'Outdated or template-bound websites undermine institutional credibility and perform poorly on mobile connections. Organizations need fast, manageable web platforms.',
    whatWeProvide: [
      'Corporate and institutional websites',
      'E-commerce storefronts with structured order management',
      'Interactive web applications and client/student portals',
      'Content management dashboards for effortless updates',
    ],
    keyFeatures: [
      'Responsive design across mobile, tablet, and desktop',
      'Clean semantic HTML and search engine optimization',
      'Fast page load speeds and asset optimization',
      'Admin-managed content without editing source code',
    ],
    benefits: [
      'Projects authority and trust to corporate and public audiences',
      'Makes your services and inquiries accessible 24/7',
      'Allows internal staff to publish updates independently',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    faqs: [
      {
        question: 'Will our team be able to update website text and projects?',
        answer:
          'Yes. We pair our web platforms with an intuitive Admin Dashboard so authorized staff can update content, projects, and contact details easily.',
      },
    ],
    icon: Globe,
  },
  {
    index: '03',
    slug: 'mobile-application-development',
    title: 'Mobile Application Development',
    category: 'Core Engineering & Design',
    shortDescription:
      'Android and iOS applications, business apps, booking applications, educational apps and custom mobile solutions.',
    intro:
      'Intuitive Android and iOS mobile applications engineered for businesses, educational institutions, booking services, and field operations.',
    problemSolved:
      'Customers and mobile staff increasingly interact from smartphones. Desktop-only platforms miss everyday engagement and slow down field workflows.',
    whatWeProvide: [
      'Cross-platform Android and iOS applications',
      'Customer booking and service-request apps',
      'Educational learning and campus companion apps',
      'Business operations and inventory mobile tools',
    ],
    keyFeatures: [
      'Clean mobile-first navigation and clear typography',
      'Secure token-based backend API synchronization',
      'Structured forms, notifications, and offline-friendly handling',
      'Preparation for Google Play and Apple App Store release',
    ],
    benefits: [
      'Reaches both Android and iOS users from a unified codebase',
      'Synchronizes seamlessly with your web admin portal',
    ],
    technologies: ['Flutter', 'React Native', 'TypeScript', 'REST APIs', 'PostgreSQL'],
    faqs: [
      {
        question: 'Do you develop for both Android and iOS?',
        answer:
          'Yes. We build cross-platform Android and iOS applications connected to unified backend APIs so your data stays synchronized across web and mobile.',
      },
    ],
    icon: Smartphone,
  },
  {
    index: '04',
    slug: 'ui-ux-graphic-design',
    title: 'UI/UX & Graphic Design',
    category: 'Core Engineering & Design',
    shortDescription:
      'User interface design, user experience research, logo design, brand identity, graphic design and digital content.',
    intro:
      'Thoughtful visual identities and human-centered interfaces designed so every digital product feels clear, credible, and effortless to use.',
    problemSolved:
      'Confusing interfaces frustrate users and inconsistent graphics weaken brand recognition. Disciplined design aligns usability with visual authority.',
    whatWeProvide: [
      'User experience research and information architecture',
      'Wireframes, interactive UI prototypes, and design systems',
      'Corporate logos, brand guidelines, and visual identity',
      'Graphic design, corporate profiles, and digital content',
    ],
    keyFeatures: [
      'Accessible typography and high-contrast visual hierarchy',
      'Scalable vector brand marks and stationery kits',
      'Developer-ready interface specifications',
    ],
    benefits: [
      'Reduces software training time and user errors',
      'Gives your organization a cohesive, trustworthy brand image',
    ],
    technologies: ['Figma', 'Vector Illustration', 'Design Systems', 'WCAG Accessibility'],
    faqs: [
      {
        question: 'Can you design a complete brand identity from scratch?',
        answer:
          'Yes. We deliver scalable vector logos, color and typography systems, corporate templates, and digital design kits.',
      },
    ],
    icon: Palette,
  },
  {
    index: '05',
    slug: 'it-support-computer-services',
    title: 'IT Support & Computer Services',
    category: 'Infrastructure & Security',
    shortDescription:
      'Computer installation, troubleshooting, maintenance, software installation, hardware support and technical assistance.',
    intro:
      'Reliable day-to-day technical support keeping office workstations, institutional computer labs, and business software running smoothly.',
    problemSolved:
      'Hardware faults, misconfigured software, and unscheduled downtime stall staff productivity. Dependable local technical support keeps teams operational.',
    whatWeProvide: [
      'Workstation and computer lab setup and configuration',
      'Hardware diagnostics, repairs, and preventative maintenance',
      'Operating system, productivity, and business software installation',
      'Ongoing helpdesk and on-site technical assistance',
    ],
    keyFeatures: [
      'Structured workstation imaging and standardized setup',
      'Root-cause troubleshooting for hardware and OS issues',
      'Routine health checks, cleanup, and backup verification',
    ],
    benefits: [
      'Minimizes staff downtime and extends hardware lifespan',
      'Provides a single accountable partner for IT issues',
    ],
    technologies: ['Windows & Linux Workstations', 'Hardware Diagnostics', 'Backup Systems'],
    faqs: [
      {
        question: 'Do you support schools, offices, and institutional computer labs?',
        answer:
          'Yes. We handle multi-unit workstation installation, software configuration, and scheduled maintenance for offices and educational institutions.',
      },
    ],
    icon: MonitorCheck,
  },
  {
    index: '06',
    slug: 'networking-cctv-systems',
    title: 'Networking & CCTV Systems',
    category: 'Infrastructure & Security',
    shortDescription:
      'Network installation, configuration, LAN/WAN solutions, Wi-Fi infrastructure, CCTV installation and security monitoring systems.',
    intro:
      'Structured local area networks, enterprise Wi-Fi coverage, and high-clarity CCTV surveillance systems engineered for offices, campuses, and commercial premises.',
    problemSolved:
      'Weak Wi-Fi coverage, disorganized cabling, and blind spots in facility monitoring create operational disruption and physical security gaps.',
    whatWeProvide: [
      'Structured LAN/WAN cabling, switching, and router configuration',
      'High-density Wi-Fi infrastructure for offices and campuses',
      'IP CCTV camera installation and NVR monitoring setup',
      'Remote viewing configuration and network documentation',
    ],
    keyFeatures: [
      'VLAN segmentation separating staff, guest, and CCTV traffic',
      'Clean rack organization and labeled topology documentation',
      'Reliable NVR retention and authorized mobile/desktop viewing',
    ],
    benefits: [
      'Consistent network speed across every room and floor',
      '24/7 facility visibility and clearer physical security accountability',
    ],
    technologies: ['LAN/WAN Routing', 'Enterprise Wi-Fi', 'VLANs', 'IP CCTV & NVR Systems'],
    faqs: [
      {
        question: 'Do you provide full site planning before installing networking or CCTV?',
        answer:
          'Yes. We assess coverage zones, cabling paths, power backup needs, and camera angles before installation.',
      },
    ],
    icon: Camera,
  },
  {
    index: '07',
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    category: 'Infrastructure & Security',
    shortDescription:
      'Security assessments, website security, network protection, vulnerability assessments, data protection and authorized penetration testing.',
    intro:
      'Proactive security assessments and defensive hardening designed to protect websites, internal networks, and sensitive organizational data.',
    problemSolved:
      'Unpatched websites, weak authentication, and flat networks expose organizations to unauthorized access, defacement, and data loss.',
    whatWeProvide: [
      'Website and web application security assessments',
      'Network protection, firewall hardening, and access reviews',
      'Structured vulnerability assessments and remediation guidance',
      'Data protection practices and authorized penetration testing',
    ],
    keyFeatures: [
      'OWASP-aligned web and API security verification',
      'Authentication, session, and HTTPS configuration audits',
      'Clear, prioritized remediation reports for leadership and IT teams',
    ],
    benefits: [
      'Identifies and closes exposures before incidents occur',
      'Builds measurable confidence with partners and regulators',
    ],
    technologies: ['OWASP Testing', 'Network Firewalls', 'TLS/HTTPS', 'Access Hardening'],
    faqs: [
      {
        question: 'How is penetration testing conducted?',
        answer:
          'All security and penetration testing is strictly authorized in writing, scoped to agreed target systems, and documented with clear remediation steps.',
      },
    ],
    icon: ShieldCheck,
  },
  {
    index: '08',
    slug: 'digital-marketing-ai-automation',
    title: 'Digital Marketing, AI & Automation',
    category: 'Growth & Automation',
    shortDescription:
      'Digital marketing, social media management, AI integrations, business automation, AI chatbots and intelligent digital solutions.',
    intro:
      'Practical digital growth strategies paired with intelligent workflow automation and AI assistants that save time and improve customer responsiveness.',
    problemSolved:
      'Organizations struggle to maintain consistent digital outreach while answering repetitive customer inquiries manually across channels.',
    whatWeProvide: [
      'Search engine optimization (SEO) and digital campaign strategy',
      'Consistent corporate social media management',
      'Business process automation connecting forms, databases, and alerts',
      'Controlled AI chatbots and intelligent knowledge integrations',
    ],
    keyFeatures: [
      'Clean metadata, structured search visibility, and analytics tracking',
      'Workflow triggers reducing manual follow-up delays',
      'AI integrations grounded in verified company information',
    ],
    benefits: [
      'Expands qualified visibility across search and social channels',
      'Accelerates customer responses without expanding manual overhead',
    ],
    technologies: ['Technical SEO', 'AI Integrations', 'Workflow Automation', 'Node.js & Python'],
    faqs: [
      {
        question: 'Can AI chatbots be restricted to our approved company information?',
        answer:
          'Yes. We design AI integrations with structured guardrails, clear escalation to human staff, and strict privacy boundaries.',
      },
    ],
    icon: Bot,
  },
];

export type CreativeVisualType =
  | 'architectural'
  | 'interior'
  | 'modeling-3d'
  | 'motion'
  | 'animation'
  | 'video'
  | 'presentations';

export interface CreativeSolutionItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  visualType: CreativeVisualType;
}

export const creativeSolutionsData: CreativeSolutionItem[] = [
  {
    index: '01',
    title: 'Architectural Design & Visualization',
    subtitle: 'Spatial Planning & Photorealistic Elevations',
    description:
      'Detailed architectural concepts, floor plans, exterior elevations, and high-clarity visualizations helping developers and institutions present spaces before construction.',
    deliverables: ['2D Floor Plans', 'Exterior Elevations', 'Site Visualization Plates'],
    visualType: 'architectural',
  },
  {
    index: '02',
    title: 'Interior Design',
    subtitle: 'Corporate, Commercial & Institutional Spaces',
    description:
      'Functional, refined interior layouts balancing lighting, material palettes, furniture zoning, and acoustic comfort for offices, campuses, and hospitality venues.',
    deliverables: ['Material Boards', 'Workspace Zoning', 'Interior Renders'],
    visualType: 'interior',
  },
  {
    index: '03',
    title: '3D Modelling & Rendering',
    subtitle: 'Precision Geometry & Studio Lighting',
    description:
      'Clean 3D product, architectural, and structural models rendered with accurate materials and lighting for presentations, marketing, and technical reviews.',
    deliverables: ['3D Mesh Assets', 'Material Texturing', 'High-Res Renders'],
    visualType: 'modeling-3d',
  },
  {
    index: '04',
    title: 'Motion Graphics',
    subtitle: 'Broadcast-Grade Visual Storytelling',
    description:
      'Dynamic title sequences, explainer graphics, kinetic typography, and branded broadcast visuals that communicate complex messages cleanly.',
    deliverables: ['Kinetic Typography', 'Logo Stings', 'Explainer Overlays'],
    visualType: 'motion',
  },
  {
    index: '05',
    title: '2D & 3D Animation',
    subtitle: 'Product Walkthroughs & Educational Visuals',
    description:
      'Structured 2D and 3D animations showcasing architectural walkthroughs, software concepts, and educational demonstrations.',
    deliverables: ['3D Walkthroughs', '2D Explainers', 'Storyboards'],
    visualType: 'animation',
  },
  {
    index: '06',
    title: 'Video Editing',
    subtitle: 'Corporate Documentaries & Digital Media',
    description:
      'Crisp post-production, color grading, audio balancing, and paced editing for institutional documentaries, corporate profiles, and campaign reels.',
    deliverables: ['Multi-Cam Editing', 'Color Grading', 'Audio Mastering'],
    visualType: 'video',
  },
  {
    index: '07',
    title: 'Visual Presentations & Creative Content',
    subtitle: 'Executive Pitch Decks & Institutional Media',
    description:
      'Art-directed slide decks, annual report layouts, and digital media kits built to present proposals to government officials, boards, and investors.',
    deliverables: ['Executive Pitch Decks', 'Institutional Profiles', 'Campaign Kits'],
    visualType: 'presentations',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}
