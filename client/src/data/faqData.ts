export interface FaqItem {
  category: 'General' | 'Process & Delivery' | 'Security & Ownership' | 'Support';
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    category: 'General',
    question: 'What types of organizations does HIDIG Technologies work with?',
    answer:
      'We work with businesses, universities, schools, government offices, NGOs, and commercial enterprises across software development, web & mobile applications, IT infrastructure, cybersecurity, and creative design.',
  },
  {
    category: 'General',
    question: 'Do you provide both software development and physical IT/CCTV installation?',
    answer:
      'Yes. In addition to software, web, and mobile development, HIDIG Technologies installs and maintains office networks, Wi-Fi infrastructure, computer workstations, and CCTV security monitoring systems.',
  },
  {
    category: 'Process & Delivery',
    question: 'How does a project engagement start?',
    answer:
      'Every project starts with a consultation to understand your goals, operational workflows, and technical needs before defining scope, architecture, design, and delivery milestones.',
  },
  {
    category: 'Process & Delivery',
    question: 'Can we update website content and portfolio items ourselves?',
    answer:
      'Yes. Our platforms include a secure Admin Dashboard allowing authorized staff to update services, projects, team profiles, and contact details without modifying code.',
  },
  {
    category: 'Security & Ownership',
    question: 'How do you handle website and network security?',
    answer:
      'We build with strict validation, encrypted transport, role-based permissions, and offer dedicated vulnerability assessments, network protection, and authorized penetration testing.',
  },
  {
    category: 'Support',
    question: 'Do you offer ongoing technical support after deployment?',
    answer:
      'Yes. We provide ongoing software maintenance, computer and hardware support, troubleshooting, and infrastructure monitoring.',
  },
];
