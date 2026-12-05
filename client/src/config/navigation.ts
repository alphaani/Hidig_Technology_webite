export interface NavLinkItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface ServiceNavItem {
  index: string;
  title: string;
  summary: string;
  slug: string;
  category: 'Core Engineering & Design' | 'Infrastructure & Security' | 'Growth & Automation';
}

export const primaryNavLinks: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services', hasMegaMenu: true },
  { label: 'Industries', href: '/industries' },
  { label: 'Experience', href: '/experience' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
];

export const serviceMenuDomains: ServiceNavItem[] = [
  {
    index: '01',
    title: 'Software Development',
    summary: 'Custom software, business management systems, enterprise solutions & automation.',
    slug: 'software-development',
    category: 'Core Engineering & Design',
  },
  {
    index: '02',
    title: 'Web Development',
    summary: 'Business websites, e-commerce platforms, web applications & institutional portals.',
    slug: 'web-development',
    category: 'Core Engineering & Design',
  },
  {
    index: '03',
    title: 'Mobile Application Development',
    summary: 'Android and iOS apps, booking platforms, educational & business mobile apps.',
    slug: 'mobile-application-development',
    category: 'Core Engineering & Design',
  },
  {
    index: '04',
    title: 'UI/UX & Graphic Design',
    summary: 'Interface design, UX research, brand identity, logo systems & digital content.',
    slug: 'ui-ux-graphic-design',
    category: 'Core Engineering & Design',
  },
  {
    index: '05',
    title: 'IT Support & Computer Services',
    summary: 'Computer installation, troubleshooting, maintenance, hardware & software support.',
    slug: 'it-support-computer-services',
    category: 'Infrastructure & Security',
  },
  {
    index: '06',
    title: 'Networking & CCTV Systems',
    summary: 'LAN/WAN infrastructure, enterprise Wi-Fi, CCTV installation & security monitoring.',
    slug: 'networking-cctv-systems',
    category: 'Infrastructure & Security',
  },
  {
    index: '07',
    title: 'Cybersecurity',
    summary: 'Security assessments, website & network protection, and authorized penetration testing.',
    slug: 'cybersecurity',
    category: 'Infrastructure & Security',
  },
  {
    index: '08',
    title: 'Digital Marketing, AI & Automation',
    summary: 'Social media management, AI integrations, chatbots & intelligent business automation.',
    slug: 'digital-marketing-ai-automation',
    category: 'Growth & Automation',
  },
];

export const footerNavigation = {
  company: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Industries', href: '/industries' },
    { label: 'Our Experience', href: '/experience' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Blog & Insights', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact Us', href: '/contact' },
  ],
  services: [
    { label: 'Software Development', href: '/services/software-development' },
    { label: 'Web Development', href: '/services/web-development' },
    { label: 'Mobile Applications', href: '/services/mobile-application-development' },
    { label: 'UI/UX & Graphic Design', href: '/services/ui-ux-graphic-design' },
    { label: 'Networking & CCTV', href: '/services/networking-cctv-systems' },
    { label: 'Cybersecurity', href: '/services/cybersecurity' },
  ],
  solutions: [
    { label: 'Creative & Design Solutions', href: '/services#creative-solutions' },
    { label: 'AI & Automation', href: '/services/digital-marketing-ai-automation' },
    { label: 'IT Support Services', href: '/services/it-support-computer-services' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms' },
  ],
} as const;
