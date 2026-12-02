import { useQuery } from '@tanstack/react-query';
import {
  Bot,
  Camera,
  CloudCog,
  Code2,
  Compass,
  Globe,
  Headphones,
  Layers,
  Megaphone,
  MonitorCheck,
  Network,
  Palette,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { industriesData, type IndustryItem } from '@/data/industriesData';
import { insightsData, type InsightArticle, type InsightCategory } from '@/data/insightsData';
import {
  projectsData,
  type ProjectCategory,
  type ProjectItem,
  type ProjectMockupVariant,
} from '@/data/projectsData';
import {
  servicesData,
  type ServiceCategory,
  type ServiceItem,
} from '@/data/servicesData';
import { apiRequest } from '@/lib/apiClient';
import type {
  AdminBlogRecord,
  AdminIndustryRecord,
  AdminJobRecord,
  AdminProjectRecord,
  AdminServiceRecord,
  AdminTeamMemberRecord,
  WebsiteSettingRecord,
} from '@/services/adminApi';

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Globe,
  Smartphone,
  Layers,
  Palette,
  MonitorCheck,
  Camera,
  Compass,
  Network,
  ShieldCheck,
  CloudCog,
  Bot,
  Megaphone,
  Headphones,
};

export interface PublicSiteConfig {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  whatsappNumber: string;
  whatsappUrl: string;
  heroHeadline: string;
  heroDescription: string;
  introHeadline: string;
  introParagraph1: string;
  introParagraph2: string;
  ctaHeadline: string;
  ctaDescription: string;
  social: {
    linkedin: string;
    github: string;
    x: string;
  };
}

export const DEFAULT_SITE_CONFIG: PublicSiteConfig = {
  companyName: 'HIDIG Technologies',
  tagline: 'Technology That Moves Businesses Forward.',
  email: 'Direct via Contact Form',
  phone: 'Available on Request',
  location: 'Wajir, Kenya',
  whatsappNumber: '',
  whatsappUrl: '',
  heroHeadline: 'Technology That Moves Businesses Forward.',
  heroDescription:
    'We build digital solutions that help businesses, institutions and organizations work smarter, grow faster and adapt to the digital world.',
  introHeadline: 'Practical digital solutions built for reliability, clarity, and growth.',
  introParagraph1:
    'HIDIG Technologies is a technology, software development, and digital solutions company serving businesses, educational institutions, government offices, and organizations ready to modernize how they work.',
  introParagraph2:
    'Our team combines software engineering, web and mobile development, cybersecurity, networking and CCTV infrastructure, and creative 3D design under one roof—helping clients adopt technology that solves real operational problems.',
  ctaHeadline: 'Have a project in mind?',
  ctaDescription:
    "Let's discuss how technology can help you achieve your goals.",
  social: {
    linkedin: '',
    github: '',
    x: '',
  },
};

export interface CmsCollectionResult<T> {
  items: T[];
  isFallback: boolean;
}

export function usePublicSettings() {
  return useQuery({
    queryKey: ['public', 'settings'],
    queryFn: async (): Promise<PublicSiteConfig> => {
      const res = await apiRequest<WebsiteSettingRecord[]>('/settings');
      const next: PublicSiteConfig = {
        ...DEFAULT_SITE_CONFIG,
        social: { ...DEFAULT_SITE_CONFIG.social },
      };
      for (const item of res.data) {
        if (item.key === 'company_profile') {
          if (item.value.name) next.companyName = String(item.value.name);
          if (item.value.tagline) next.tagline = String(item.value.tagline);
        }
        if (item.key === 'contact_info') {
          if (item.value.email && !String(item.value.email).startsWith('[')) {
            next.email = String(item.value.email);
          }
          if (item.value.phone && !String(item.value.phone).startsWith('[')) {
            next.phone = String(item.value.phone);
          }
          if (item.value.location && !String(item.value.location).startsWith('[')) {
            next.location = String(item.value.location);
          }
          if (item.value.whatsapp) {
            const rawWa = String(item.value.whatsapp).trim();
            next.whatsappNumber = rawWa;
            if (rawWa.startsWith('https://wa.me/') || rawWa.startsWith('http://wa.me/')) {
              next.whatsappUrl = rawWa;
            } else {
              let digits = rawWa.replace(/[^0-9]/g, '');
              if (digits.startsWith('0') && (digits.length === 10 || digits.length === 9)) {
                digits = `254${digits.slice(1)}`;
              }
              next.whatsappUrl = digits ? `https://wa.me/${digits}` : '';
            }
          }
        }
        if (item.key === 'homepage_hero') {
          if (item.value.headline) next.heroHeadline = String(item.value.headline);
          if (item.value.description) next.heroDescription = String(item.value.description);
        }
        if (item.key === 'homepage_intro') {
          if (item.value.headline) next.introHeadline = String(item.value.headline);
          if (item.value.paragraph1) next.introParagraph1 = String(item.value.paragraph1);
          if (item.value.paragraph2) next.introParagraph2 = String(item.value.paragraph2);
        }
        if (item.key === 'homepage_cta') {
          if (item.value.headline) next.ctaHeadline = String(item.value.headline);
          if (item.value.description) next.ctaDescription = String(item.value.description);
        }
        if (item.key === 'social_links') {
          next.social = {
            linkedin: String(item.value.linkedin || ''),
            github: String(item.value.github || ''),
            x: String(item.value.x || ''),
          };
        }
      }
      return next;
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}

function mapServiceRecord(r: AdminServiceRecord): ServiceItem {
  const fallback = servicesData.find((s) => s.slug === r.slug);
  const categoryName =
    (r.category?.name as ServiceCategory) || fallback?.category || 'Core Engineering & Design';
  return {
    index: r.indexCode,
    slug: r.slug,
    title: r.title,
    category: categoryName,
    shortDescription: r.shortDescription,
    intro: r.intro,
    problemSolved: r.problemSolved,
    whatWeProvide: r.whatWeProvide.length ? r.whatWeProvide : fallback?.whatWeProvide ?? [],
    keyFeatures: r.keyFeatures.length ? r.keyFeatures : fallback?.keyFeatures ?? [],
    benefits: r.benefits.length ? r.benefits : fallback?.benefits ?? [],
    technologies: r.technologies.length ? r.technologies : fallback?.technologies ?? [],
    faqs: fallback?.faqs ?? [],
    icon: ICON_MAP[r.iconName] ?? fallback?.icon ?? Code2,
  };
}

export function usePublicServices() {
  const query = useQuery({
    queryKey: ['public', 'services'],
    queryFn: async (): Promise<CmsCollectionResult<ServiceItem>> => {
      const res = await apiRequest<AdminServiceRecord[]>('/services?limit=50');
      return {
        items: res.data.map(mapServiceRecord),
        isFallback: false,
      };
    },
    staleTime: 3 * 60 * 1000,
    retry: 1,
  });

  const resolved = query.data && query.data.items.length > 0 ? query.data.items : servicesData;

  return {
    ...query,
    data: resolved,
    isUsingFallback: query.isError || !query.data || query.data.items.length === 0,
  };
}

function mapProjectRecord(r: AdminProjectRecord): ProjectItem {
  const fallback = projectsData.find((p) => p.slug === r.slug);
  return {
    slug: r.slug,
    title: r.title,
    category: (r.category?.name as ProjectCategory) || fallback?.category || 'Software Systems',
    industry: r.industry,
    projectType: r.projectType,
    dateLabel: r.isDemoShowcase
      ? 'Sample Concept'
      : new Date(r.createdAt).toLocaleDateString(),
    isDemoShowcase: r.isDemoShowcase,
    featured: r.featured,
    shortDescription: r.shortDescription,
    overview: r.overview,
    challenge: r.challenge,
    solution: r.solution,
    technologies: r.technologies,
    deliverables: r.deliverables,
    mockupVariant: (fallback?.mockupVariant ?? 'enterprise-portal') as ProjectMockupVariant,
    coverImageUrl: r.coverImageUrl || undefined,
    galleryUrls: Array.isArray(r.galleryUrls) ? r.galleryUrls : undefined,
    externalUrl: r.externalUrl || undefined,
  };
}

export function usePublicProjects() {
  const query = useQuery({
    queryKey: ['public', 'projects'],
    queryFn: async (): Promise<CmsCollectionResult<ProjectItem>> => {
      const res = await apiRequest<AdminProjectRecord[]>('/projects?limit=50');
      return {
        items: res.data.map(mapProjectRecord),
        isFallback: false,
      };
    },
    staleTime: 3 * 60 * 1000,
    retry: 1,
  });

  const resolved = query.data && query.data.items.length > 0 ? query.data.items : projectsData;

  return {
    ...query,
    data: resolved,
    isUsingFallback: query.isError || !query.data || query.data.items.length === 0,
  };
}

function mapBlogRecord(r: AdminBlogRecord): InsightArticle {
  const sections =
    (r.content?.sections as Array<{ heading: string; paragraphs: string[] }>) ?? [];
  return {
    slug: r.slug,
    title: r.title,
    category: (r.category?.name as InsightCategory) || 'Technology',
    readingTime: `${r.readingMinutes} min read`,
    publishedLabel: r.isSampleContent
      ? 'Sample Editorial // Manageable via Admin'
      : r.publishedAt
        ? new Date(r.publishedAt).toLocaleDateString()
        : 'Published',
    authorRole: 'HIDIG Technologies Editorial',
    featured: r.featured,
    isSampleContent: r.isSampleContent,
    excerpt: r.excerpt,
    sections:
      sections.length > 0
        ? sections
        : [{ heading: r.title, paragraphs: [r.excerpt] }],
  };
}

export function usePublicInsights() {
  const query = useQuery({
    queryKey: ['public', 'insights'],
    queryFn: async (): Promise<CmsCollectionResult<InsightArticle>> => {
      const res = await apiRequest<AdminBlogRecord[]>('/blog?limit=50');
      return {
        items: res.data.map(mapBlogRecord),
        isFallback: false,
      };
    },
    staleTime: 3 * 60 * 1000,
    retry: 1,
  });

  const resolved = query.data && query.data.items.length > 0 ? query.data.items : insightsData;

  return {
    ...query,
    data: resolved,
    isUsingFallback: query.isError || !query.data || query.data.items.length === 0,
  };
}

function mapIndustryRecord(r: AdminIndustryRecord): IndustryItem {
  return {
    id: r.slug,
    index: r.indexCode,
    name: r.name,
    headline: r.headline,
    summary: r.summary,
    challengesSolved: r.challengesSolved,
    recommendedServices: r.recommendedServices,
  };
}

export function usePublicIndustries() {
  const query = useQuery({
    queryKey: ['public', 'industries'],
    queryFn: async (): Promise<CmsCollectionResult<IndustryItem>> => {
      const res = await apiRequest<AdminIndustryRecord[]>('/industries?limit=50');
      return {
        items: res.data.map(mapIndustryRecord),
        isFallback: false,
      };
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const resolved = query.data && query.data.items.length > 0 ? query.data.items : industriesData;

  return {
    ...query,
    data: resolved,
    isUsingFallback: query.isError || !query.data || query.data.items.length === 0,
  };
}

export function usePublicOpenJobs() {
  return useQuery({
    queryKey: ['public', 'jobs'],
    queryFn: async (): Promise<AdminJobRecord[]> => {
      const res = await apiRequest<AdminJobRecord[]>('/careers/jobs?limit=20');
      return res.data;
    },
    staleTime: 2 * 60 * 1000,
    retry: 1,
  });
}

export function usePublicTeamMembers() {
  return useQuery({
    queryKey: ['public', 'team'],
    queryFn: async (): Promise<AdminTeamMemberRecord[]> => {
      const res = await apiRequest<AdminTeamMemberRecord[]>('/team?limit=24');
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}
