import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient, RoleName, PublishStatus, BlogStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding HIDIG Technologies PostgreSQL database...');

  // 1. Roles
  const roles = await Promise.all([
    prisma.role.upsert({
      where: { name: RoleName.SUPER_ADMIN },
      update: {},
      create: {
        name: RoleName.SUPER_ADMIN,
        description: 'Full platform, user, security, and configuration privileges.',
      },
    }),
    prisma.role.upsert({
      where: { name: RoleName.ADMIN },
      update: {},
      create: {
        name: RoleName.ADMIN,
        description: 'Manage services, projects, inquiries, careers, insights, and settings.',
      },
    }),
    prisma.role.upsert({
      where: { name: RoleName.EDITOR },
      update: {},
      create: {
        name: RoleName.EDITOR,
        description: 'Author and publish insights, portfolio entries, and media.',
      },
    }),
  ]);

  const superAdminRole = roles[0];

  // 2. Initial Admin User
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@hidigtech.local';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!@#';
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      fullName: 'HIDIG Administrator',
      passwordHash,
      roleId: superAdminRole.id,
      isActive: true,
    },
  });

  // 3. Service Categories & 8 Core Services
  const [coreCat, infraCat, growthCat] = await Promise.all([
    prisma.serviceCategory.upsert({
      where: { slug: 'core-engineering-design' },
      update: {},
      create: { name: 'Core Engineering & Design', slug: 'core-engineering-design', sortOrder: 1 },
    }),
    prisma.serviceCategory.upsert({
      where: { slug: 'infrastructure-security' },
      update: {},
      create: { name: 'Infrastructure & Security', slug: 'infrastructure-security', sortOrder: 2 },
    }),
    prisma.serviceCategory.upsert({
      where: { slug: 'growth-automation' },
      update: {},
      create: { name: 'Growth & Automation', slug: 'growth-automation', sortOrder: 3 },
    }),
  ]);

  const seedServices = [
    {
      indexCode: '01',
      title: 'Software Development',
      slug: 'software-development',
      categoryId: coreCat.id,
      iconName: 'Code2',
      shortDescription:
        'Custom software, business management systems, enterprise solutions, database systems and automation software.',
      intro:
        'We build dependable software tailored to how your business, university, or institution operates.',
      problemSolved:
        'Generic software forces teams into manual workarounds. Custom systems unify records and approvals.',
      whatWeProvide: [
        'Custom business management systems',
        'Institutional & university management systems',
        'Relational database architecture',
      ],
      keyFeatures: ['Role-based access control', 'Normalized PostgreSQL databases', 'Audit logs'],
      benefits: ['Full codebase ownership', 'Eliminates manual data entry'],
      technologies: ['TypeScript', 'Node.js', 'Express', 'React', 'PostgreSQL', 'Prisma'],
      sortOrder: 1,
    },
    {
      indexCode: '02',
      title: 'Web Development',
      slug: 'web-development',
      categoryId: coreCat.id,
      iconName: 'Globe',
      shortDescription:
        'Business websites, e-commerce platforms, web applications, portals and custom website solutions.',
      intro:
        'Modern, fast, and accessible websites and web portals crafted for institutions and businesses.',
      problemSolved:
        'Outdated websites erode institutional credibility and perform poorly on mobile networks.',
      whatWeProvide: ['Corporate websites', 'E-commerce platforms', 'Web portals'],
      keyFeatures: ['Responsive layouts', 'Technical SEO', 'CMS-managed updates'],
      benefits: ['Distinctive institutional credibility', 'Fast load speed'],
      technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
      sortOrder: 2,
    },
    {
      indexCode: '03',
      title: 'Mobile Application Development',
      slug: 'mobile-application-development',
      categoryId: coreCat.id,
      iconName: 'Smartphone',
      shortDescription:
        'Android and iOS applications, business apps, booking applications, educational apps and custom mobile solutions.',
      intro:
        'Intuitive Android and iOS mobile applications engineered for businesses, education, and booking workflows.',
      problemSolved: 'Desktop-only tools slow down customers and mobile teams.',
      whatWeProvide: ['Android & iOS apps', 'Booking & educational apps', 'Business mobile tools'],
      keyFeatures: ['Cross-platform codebase', 'Secure API synchronization'],
      benefits: ['Unified Android & iOS reach', 'Central admin sync'],
      technologies: ['Flutter', 'React Native', 'TypeScript', 'REST APIs', 'PostgreSQL'],
      sortOrder: 3,
    },
    {
      indexCode: '04',
      title: 'UI/UX & Graphic Design',
      slug: 'ui-ux-graphic-design',
      categoryId: coreCat.id,
      iconName: 'Palette',
      shortDescription:
        'User interface design, user experience research, logo design, brand identity, graphic design and digital content.',
      intro:
        'Thoughtful visual identities and human-centered interfaces designed for clarity and trust.',
      problemSolved: 'Confusing interfaces frustrate users and inconsistent visuals weaken recognition.',
      whatWeProvide: ['UX research & wireframes', 'Brand identity & logos', 'Graphic design'],
      keyFeatures: ['High-contrast visual hierarchy', 'Scalable vector assets'],
      benefits: ['Higher user adoption', 'Cohesive institutional identity'],
      technologies: ['Figma', 'Vector Illustration', 'Design Systems'],
      sortOrder: 4,
    },
    {
      indexCode: '05',
      title: 'IT Support & Computer Services',
      slug: 'it-support-computer-services',
      categoryId: infraCat.id,
      iconName: 'MonitorCheck',
      shortDescription:
        'Computer installation, troubleshooting, maintenance, software installation, hardware support and technical assistance.',
      intro:
        'Reliable day-to-day technical support keeping office workstations and institutional labs operational.',
      problemSolved: 'Hardware faults and unscheduled downtime stall staff productivity.',
      whatWeProvide: ['Workstation installation', 'Troubleshooting & maintenance', 'Hardware support'],
      keyFeatures: ['Standardized setup', 'Preventative maintenance'],
      benefits: ['Minimizes staff downtime'],
      technologies: ['Windows & Linux', 'Hardware Diagnostics', 'Backup Systems'],
      sortOrder: 5,
    },
    {
      indexCode: '06',
      title: 'Networking & CCTV Systems',
      slug: 'networking-cctv-systems',
      categoryId: infraCat.id,
      iconName: 'Camera',
      shortDescription:
        'Network installation, configuration, LAN/WAN solutions, Wi-Fi infrastructure, CCTV installation and security monitoring systems.',
      intro:
        'Structured LAN/WAN networks, enterprise Wi-Fi, and CCTV surveillance systems for offices and campuses.',
      problemSolved: 'Weak Wi-Fi and monitoring blind spots create operational and security gaps.',
      whatWeProvide: ['LAN/WAN installation', 'Wi-Fi infrastructure', 'CCTV & NVR monitoring'],
      keyFeatures: ['VLAN segmentation', 'Clean rack topology'],
      benefits: ['Consistent connectivity', '24/7 facility visibility'],
      technologies: ['LAN/WAN Routing', 'Enterprise Wi-Fi', 'IP CCTV & NVR'],
      sortOrder: 6,
    },
    {
      indexCode: '07',
      title: 'Cybersecurity',
      slug: 'cybersecurity',
      categoryId: infraCat.id,
      iconName: 'ShieldCheck',
      shortDescription:
        'Security assessments, website security, network protection, vulnerability assessments, data protection and authorized penetration testing.',
      intro:
        'Proactive security assessments and defensive hardening for websites, networks, and sensitive data.',
      problemSolved: 'Unpatched sites and flat networks expose organizations to data loss.',
      whatWeProvide: ['Website & network security', 'Vulnerability assessments', 'Authorized pentesting'],
      keyFeatures: ['OWASP verification', 'Actionable remediation reports'],
      benefits: ['Closes exposures proactively'],
      technologies: ['OWASP Testing', 'Network Firewalls', 'TLS/HTTPS'],
      sortOrder: 7,
    },
    {
      indexCode: '08',
      title: 'Digital Marketing, AI & Automation',
      slug: 'digital-marketing-ai-automation',
      categoryId: growthCat.id,
      iconName: 'Bot',
      shortDescription:
        'Digital marketing, social media management, AI integrations, business automation, AI chatbots and intelligent digital solutions.',
      intro:
        'Practical digital growth strategies paired with workflow automation and AI assistants.',
      problemSolved: 'Manual follow-ups and inconsistent digital outreach limit growth.',
      whatWeProvide: ['SEO & social media management', 'Business automation', 'AI chatbots'],
      keyFeatures: ['Search visibility', 'Controlled AI workflows'],
      benefits: ['Faster customer response'],
      technologies: ['Technical SEO', 'AI Integrations', 'Workflow Automation'],
      sortOrder: 8,
    },
  ];

  for (const svc of seedServices) {
    await prisma.service.upsert({
      where: { slug: svc.slug },
      update: {},
      create: { ...svc, status: PublishStatus.PUBLISHED },
    });
  }

  // 4. Portfolio Categories & Reference Architectures
  const projCats = await Promise.all(
    [
      { name: 'Software Systems', slug: 'software-systems' },
      { name: 'Mobile Applications', slug: 'mobile-applications' },
      { name: 'Websites', slug: 'websites' },
      { name: 'Creative Designs', slug: 'creative-designs' },
      { name: 'AI & Technology', slug: 'ai-and-technology' },
    ].map((c) =>
      prisma.projectCategory.upsert({
        where: { slug: c.slug },
        update: {},
        create: c,
      }),
    ),
  );

  const seedProjects = [
    {
      title: 'Academic & Student Records System Architecture',
      slug: 'university-academic-management-architecture',
      shortDescription:
        'Comprehensive academic records, course registration, student fee ledger, and role-based faculty portal engineered for higher education workflows.',
      overview:
        'Modular institutional software architecture unifying admissions, enrollment, grading workflows, and finance reporting.',
      challenge: 'Disconnected spreadsheets slow down student services and institutional audits.',
      solution: 'Normalized PostgreSQL database paired with a clean React + TypeScript portal.',
      industry: 'Higher Education & Institutions',
      projectType: 'Institutional Management Platform',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
      deliverables: ['Registrar & student portal', 'Enrollment workflows', 'Audit logging'],
      isDemoShowcase: true,
      featured: true,
      categoryId: projCats[0].id,
    },
    {
      title: 'Service Booking & Mobile Companion App',
      slug: 'booking-and-field-mobile-companion',
      shortDescription:
        'Cross-platform Android and iOS application enabling real-time service bookings, status notifications, and mobile field updates.',
      overview:
        'Unified mobile experience engineered to connect customers and field staff directly with central web operations in real time.',
      challenge: 'Manual phone bookings and paper job sheets lead to scheduling conflicts and delayed customer updates.',
      solution: 'Built an intuitive mobile interface synchronized via REST APIs with automated validation and central dashboard management.',
      industry: 'Commercial & Education Services',
      projectType: 'Cross-Platform Android & iOS App',
      technologies: ['Flutter', 'TypeScript', 'REST API', 'PostgreSQL', 'Docker'],
      deliverables: ['Android & iOS booking experience', 'Real-time status synchronization', 'Central management console'],
      isDemoShowcase: true,
      featured: true,
      categoryId: projCats[1].id,
    },
    {
      title: 'Corporate & E-Commerce Web Platform',
      slug: 'corporate-institutional-web-platform',
      shortDescription:
        'High-speed corporate website and digital storefront featuring structured catalog search, inquiry routing, and CMS-driven content management.',
      overview:
        'Responsive web platform built for clarity, fast mobile performance, search engine visibility, and effortless staff updates.',
      challenge: 'Generic templates load slowly on mobile networks and lack clean administrative workflows for updating catalogs.',
      solution: 'Engineered a code-split React and Tailwind CSS frontend backed by a secure REST API and admin content portal.',
      industry: 'Business & Retail',
      projectType: 'Custom Web & Portal Solution',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
      deliverables: ['Responsive corporate & catalog pages', 'Search & inquiry capture pipeline', 'Administrative CMS portal'],
      isDemoShowcase: true,
      featured: true,
      categoryId: projCats[2].id,
    },
    {
      title: 'Architectural 3D Visualization & Brand Kit',
      slug: 'architectural-3d-brand-visualization-suite',
      shortDescription:
        'Integrated spatial visualization, interior material concepts, geometric brand identity, and executive presentation collateral.',
      overview:
        'Demonstrates HIDIG Technologies’ Creative & Design Solutions practice combining architectural visualization with corporate brand systems.',
      challenge: 'Property and corporate initiatives need clear 3D visuals and cohesive presentation decks to win stakeholder confidence.',
      solution: 'Delivered precision 3D elevations, coordinated interior palettes, scalable vector marks, and executive slide templates.',
      industry: 'Architecture & Corporate Identity',
      projectType: '3D Modeling, Interior & Brand System',
      technologies: ['3D Modeling', 'Rendering', 'Figma', 'Vector Systems', 'Motion Graphics'],
      deliverables: ['Exterior & interior 3D visual renders', 'Corporate identity & vector guidelines', 'Executive visual presentation deck'],
      isDemoShowcase: true,
      featured: false,
      categoryId: projCats[3].id,
    },
    {
      title: 'AI Inquiry Triage & Security Monitoring Suite',
      slug: 'intelligent-inquiry-triage-automation',
      shortDescription:
        'Automated customer inquiry routing, structured AI assistant workflows, and hardened API/network security controls.',
      overview:
        'Reference automation architecture combining structured AI assistance with strict validation, logging, and security governance.',
      challenge: 'Organizations receive high inquiry volumes across channels while facing strict data protection obligations.',
      solution: 'Combined rule-based qualification, PostgreSQL audit logging, and OWASP-aligned security hardening.',
      industry: 'Enterprise Operations & Security',
      projectType: 'AI Automation & Cybersecurity Baseline',
      technologies: ['AI Automation', 'TypeScript', 'Node.js', 'OWASP', 'PostgreSQL'],
      deliverables: ['Automated inquiry workflow', 'Role-gated administrative review', 'Hardened security baseline'],
      isDemoShowcase: true,
      featured: false,
      categoryId: projCats[4].id,
    },
  ];

  for (const proj of seedProjects) {
    await prisma.project.upsert({
      where: { slug: proj.slug },
      update: {},
      create: { ...proj, status: PublishStatus.PUBLISHED },
    });
  }

  // 5. Blog Category
  await prisma.blogCategory.upsert({
    where: { slug: 'software-development' },
    update: {},
    create: { name: 'Software Development', slug: 'software-development' },
  });

  // 6. Website Settings & SEO Metadata
  const defaultSettings: Array<{ key: string; value: unknown; groupName: string }> = [
    {
      key: 'company_profile',
      groupName: 'general',
      value: {
        name: 'HIDIG Technologies',
        tagline: 'Technology That Moves Businesses Forward.',
      },
    },
    {
      key: 'contact_info',
      groupName: 'contact',
      value: {
        email: '',
        phone: '',
        whatsapp: '',
        location: 'Wajir, Kenya',
      },
    },
    {
      key: 'social_links',
      groupName: 'social',
      value: {
        linkedin: '',
        github: '',
        x: '',
      },
    },
    {
      key: 'homepage_hero',
      groupName: 'homepage',
      value: {
        headline: 'Technology That Moves Businesses Forward.',
        description:
          'We build digital solutions that help businesses, institutions and organizations work smarter, grow faster and adapt to the digital world.',
      },
    },
    {
      key: 'homepage_cta',
      groupName: 'homepage',
      value: {
        headline: 'Have a project in mind?',
        description: "Let's discuss how technology can help you achieve your goals.",
      },
    },
  ];

  for (const setting of defaultSettings) {
    await prisma.websiteSetting.upsert({
      where: { key: setting.key },
      update: {},
      create: {
        key: setting.key,
        value: setting.value as object,
        groupName: setting.groupName,
      },
    });
  }

  await prisma.seoMetadata.upsert({
    where: { routePath: '/' },
    update: {},
    create: {
      routePath: '/',
      title: 'HIDIG Technologies | Technology That Moves Businesses Forward.',
      description:
        'We build digital solutions that help businesses, institutions and organizations work smarter, grow faster and adapt to the digital world.',
    },
  });

  console.log('HIDIG Technologies seed completed successfully.');
}

main()
  .catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
