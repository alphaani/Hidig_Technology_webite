import { apiRequest } from '@/lib/apiClient';

export type RoleName = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR';
export type PublishStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type BlogStatus = 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'ARCHIVED';
export type InquiryStatus = 'NEW' | 'CONTACTED' | 'IN_DISCUSSION' | 'QUALIFIED' | 'CLOSED';
export type JobStatus = 'OPEN' | 'PAUSED' | 'CLOSED';
export type ApplicationStatus = 'SUBMITTED' | 'REVIEWING' | 'SHORTLISTED' | 'REJECTED' | 'HIRED';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: RoleName;
}

export interface DashboardOverview {
  counts: {
    totalProjects: number;
    publishedProjects: number;
    draftProjects: number;
    totalInquiries: number;
    newInquiries: number;
    publishedBlogPosts: number;
    publishedServices: number;
  };
  recentActivity: Array<{
    id: string;
    action: string;
    entityType: string;
    summary: string;
    createdAt: string;
    actor: { id: string; fullName: string; email: string } | null;
  }>;
}

export interface CategoryRecord {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  sortOrder?: number;
}

export interface AdminServiceRecord {
  id: string;
  indexCode: string;
  title: string;
  slug: string;
  shortDescription: string;
  intro: string;
  problemSolved: string;
  whatWeProvide: string[];
  keyFeatures: string[];
  benefits: string[];
  technologies: string[];
  iconName: string;
  status: PublishStatus;
  sortOrder: number;
  categoryId: string;
  category?: CategoryRecord;
}

export interface AdminProjectRecord {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  industry: string;
  projectType: string;
  externalUrl?: string | null;
  coverImageUrl?: string | null;
  galleryUrls?: string[];
  technologies: string[];
  deliverables: string[];
  isDemoShowcase: boolean;
  featured: boolean;
  status: PublishStatus;
  categoryId: string;
  category?: CategoryRecord;
  createdAt: string;
}

export interface AdminBlogRecord {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: Record<string, unknown>;
  coverImageUrl?: string | null;
  readingMinutes: number;
  featured: boolean;
  isSampleContent: boolean;
  status: BlogStatus;
  publishedAt?: string | null;
  scheduledFor?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  categoryId: string;
  category?: CategoryRecord;
  createdAt: string;
}

export interface AdminInquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  serviceInterested: string;
  budgetRange?: string | null;
  timeline?: string | null;
  subject: string;
  message: string;
  status: InquiryStatus;
  internalNotes?: string | null;
  createdAt: string;
}

export interface AdminIndustryRecord {
  id: string;
  indexCode: string;
  name: string;
  slug: string;
  headline: string;
  summary: string;
  challengesSolved: string[];
  recommendedServices: string[];
  sortOrder: number;
  status: PublishStatus;
}

export interface AdminTeamMemberRecord {
  id: string;
  fullName: string;
  roleTitle: string;
  department?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface AdminJobRecord {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: string;
  summary: string;
  responsibilities?: string[];
  requirements?: string[];
  status: JobStatus;
  createdAt: string;
  _count?: { applications: number };
}

export interface AdminApplicationRecord {
  id: string;
  fullName: string;
  email: string;
  phone?: string | null;
  discipline: string;
  portfolioUrl?: string | null;
  coverNote: string;
  status: ApplicationStatus;
  createdAt: string;
  job?: { id: string; title: string; slug: string } | null;
}

export interface AdminMediaRecord {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  url: string;
  storageProvider: 'cloudflare-r2' | 'cloudflare-images' | 'local' | string;
  storageKey?: string | null;
  altText?: string | null;
  folder: string;
  createdAt: string;
}

export interface MediaStorageStatusRecord {
  activeProvider: 'cloudflare-r2' | 'cloudflare-images' | 'local';
  configuredMode: string;
  r2Configured: boolean;
  imagesConfigured: boolean;
  r2Bucket: string | null;
  r2PublicUrl: string | null;
  imagesDeliveryUrl: string | null;
}

export interface IntegrationsStatusRecord {
  database: {
    connected: boolean;
    engine: string;
  };
  email: {
    configured: boolean;
    provider: 'gmail' | 'smtp' | 'unconfigured';
    senderEmail: string | null;
    receiverEmail: string | null;
  };
  mediaStorage: MediaStorageStatusRecord;
}

export interface WebsiteSettingRecord {
  id: string;
  key: string;
  value: Record<string, unknown>;
  groupName: string;
}

export interface SeoMetadataRecord {
  id: string;
  routePath: string;
  title: string;
  description: string;
  canonicalUrl?: string | null;
  ogImageUrl?: string | null;
  noIndex: boolean;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  fullName: string;
  isActive: boolean;
  lastLoginAt?: string | null;
  role: { id: string; name: RoleName };
}

export const adminApi = {
  // Auth
  me: () => apiRequest<{ user: AuthUser }>('/auth/me'),
  login: (body: { email: string; password: string }) =>
    apiRequest<{ user: AuthUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
      skipAuthRefresh: true,
    }),
  logout: () => apiRequest<null>('/auth/logout', { method: 'POST', skipAuthRefresh: true }),

  // Overview
  getOverview: () => apiRequest<DashboardOverview>('/settings/dashboard/overview'),

  // Categories
  listCategories: (type: 'service' | 'project' | 'blog' | 'tag') =>
    apiRequest<CategoryRecord[]>(`/categories/${type}`),
  createCategory: (
    type: 'service' | 'project' | 'blog' | 'tag',
    body: { name: string; slug?: string; description?: string; sortOrder?: number },
  ) => apiRequest<CategoryRecord>(`/categories/${type}`, { method: 'POST', body: JSON.stringify(body) }),
  deleteCategory: (type: 'service' | 'project' | 'blog' | 'tag', id: string) =>
    apiRequest<null>(`/categories/${type}/${id}`, { method: 'DELETE' }),

  // Services
  listServices: (search = '', page = 1, status = '') =>
    apiRequest<AdminServiceRecord[]>(
      `/services/admin/all?limit=10&page=${page}&search=${encodeURIComponent(search)}${status ? `&status=${status}` : ''}`,
    ),
  createService: (body: Omit<AdminServiceRecord, 'id' | 'category'>) =>
    apiRequest<AdminServiceRecord>('/services', { method: 'POST', body: JSON.stringify(body) }),
  updateService: (id: string, body: Partial<AdminServiceRecord>) =>
    apiRequest<AdminServiceRecord>(`/services/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteService: (id: string) => apiRequest<null>(`/services/${id}`, { method: 'DELETE' }),

  // Projects
  listProjects: (search = '', status = '', page = 1) =>
    apiRequest<AdminProjectRecord[]>(
      `/projects/admin/all?limit=10&page=${page}&search=${encodeURIComponent(search)}${status ? `&status=${status}` : ''}`,
    ),
  createProject: (body: Omit<AdminProjectRecord, 'id' | 'category' | 'createdAt'>) =>
    apiRequest<AdminProjectRecord>('/projects', { method: 'POST', body: JSON.stringify(body) }),
  updateProject: (id: string, body: Partial<AdminProjectRecord>) =>
    apiRequest<AdminProjectRecord>(`/projects/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteProject: (id: string) => apiRequest<null>(`/projects/${id}`, { method: 'DELETE' }),

  // Blog
  listBlog: (search = '', status = '', page = 1) =>
    apiRequest<AdminBlogRecord[]>(
      `/blog/admin/all?limit=10&page=${page}&search=${encodeURIComponent(search)}${status ? `&status=${status}` : ''}`,
    ),
  createBlog: (body: Omit<AdminBlogRecord, 'id' | 'category' | 'createdAt'>) =>
    apiRequest<AdminBlogRecord>('/blog', { method: 'POST', body: JSON.stringify(body) }),
  updateBlog: (id: string, body: Partial<AdminBlogRecord>) =>
    apiRequest<AdminBlogRecord>(`/blog/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteBlog: (id: string) => apiRequest<null>(`/blog/${id}`, { method: 'DELETE' }),

  // Industries & Team
  listIndustries: (search = '', page = 1) =>
    apiRequest<AdminIndustryRecord[]>(
      `/industries/admin/all?limit=12&page=${page}&search=${encodeURIComponent(search)}`,
    ),
  createIndustry: (body: Omit<AdminIndustryRecord, 'id'>) =>
    apiRequest<AdminIndustryRecord>('/industries', { method: 'POST', body: JSON.stringify(body) }),
  updateIndustry: (id: string, body: Partial<AdminIndustryRecord>) =>
    apiRequest<AdminIndustryRecord>(`/industries/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteIndustry: (id: string) => apiRequest<null>(`/industries/${id}`, { method: 'DELETE' }),

  listTeam: (search = '', page = 1) =>
    apiRequest<AdminTeamMemberRecord[]>(
      `/team/admin/all?limit=12&page=${page}&search=${encodeURIComponent(search)}`,
    ),
  createTeam: (body: Omit<AdminTeamMemberRecord, 'id'>) =>
    apiRequest<AdminTeamMemberRecord>('/team', { method: 'POST', body: JSON.stringify(body) }),
  updateTeam: (id: string, body: Partial<AdminTeamMemberRecord>) =>
    apiRequest<AdminTeamMemberRecord>(`/team/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteTeam: (id: string) => apiRequest<null>(`/team/${id}`, { method: 'DELETE' }),

  // Inquiries
  listInquiries: (search = '', status = '', page = 1) =>
    apiRequest<AdminInquiryRecord[]>(
      `/inquiries?limit=10&page=${page}&search=${encodeURIComponent(search)}${status ? `&status=${status}` : ''}`,
    ),
  updateInquiry: (id: string, body: { status?: InquiryStatus; internalNotes?: string }) =>
    apiRequest<AdminInquiryRecord>(`/inquiries/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  replyInquiry: (id: string, body: { subject: string; message: string }) =>
    apiRequest<{ sent: boolean; recipient: string; inquiry: AdminInquiryRecord }>(
      `/inquiries/${id}/reply`,
      { method: 'POST', body: JSON.stringify(body) },
    ),
  deleteInquiry: (id: string) => apiRequest<null>(`/inquiries/${id}`, { method: 'DELETE' }),

  // Careers & Applications
  listJobs: (page = 1) => apiRequest<AdminJobRecord[]>(`/careers/jobs/admin/all?limit=10&page=${page}`),
  createJob: (body: Omit<AdminJobRecord, 'id' | 'createdAt' | '_count'> & { responsibilities?: string[]; requirements?: string[] }) =>
    apiRequest<AdminJobRecord>('/careers/jobs', { method: 'POST', body: JSON.stringify(body) }),
  updateJob: (id: string, body: Partial<AdminJobRecord>) =>
    apiRequest<AdminJobRecord>(`/careers/jobs/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteJob: (id: string) => apiRequest<null>(`/careers/jobs/${id}`, { method: 'DELETE' }),

  listApplications: (status = '', page = 1) =>
    apiRequest<AdminApplicationRecord[]>(
      `/careers/applications?limit=10&page=${page}${status ? `&status=${status}` : ''}`,
    ),
  updateApplicationStatus: (id: string, status: ApplicationStatus) =>
    apiRequest<AdminApplicationRecord>(`/careers/applications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  // Media
  getMediaStatus: () => apiRequest<MediaStorageStatusRecord>('/media/status'),
  listMedia: (page = 1, search = '', folder = '') =>
    apiRequest<AdminMediaRecord[]>(
      `/media?limit=18&page=${page}&search=${encodeURIComponent(search)}${folder ? `&folder=${encodeURIComponent(folder)}` : ''}`,
    ),
  uploadMedia: (formData: FormData) =>
    apiRequest<AdminMediaRecord>('/media', { method: 'POST', body: formData }),
  deleteMedia: (id: string) => apiRequest<null>(`/media/${id}`, { method: 'DELETE' }),

  // Settings, Integrations & SEO
  listSettings: () => apiRequest<WebsiteSettingRecord[]>('/settings'),
  upsertSetting: (body: { key: string; value: Record<string, unknown>; groupName: string }) =>
    apiRequest<WebsiteSettingRecord>('/settings', { method: 'PUT', body: JSON.stringify(body) }),
  getIntegrations: () => apiRequest<IntegrationsStatusRecord>('/settings/integrations'),
  sendTestEmail: (toEmail?: string) =>
    apiRequest<{ sent: boolean; recipient: string | null; provider: string }>(
      '/settings/integrations/test-email',
      {
        method: 'POST',
        body: JSON.stringify({ toEmail: toEmail || '' }),
      },
    ),
  listSeo: () => apiRequest<SeoMetadataRecord[]>('/settings/seo'),
  upsertSeo: (body: Omit<SeoMetadataRecord, 'id'>) =>
    apiRequest<SeoMetadataRecord>('/settings/seo', { method: 'PUT', body: JSON.stringify(body) }),

  // Users
  listUsers: () => apiRequest<AdminUserRecord[]>('/users?limit=50'),
  createUser: (body: { email: string; password: string; fullName: string; roleName: RoleName; isActive: boolean }) =>
    apiRequest<AdminUserRecord>('/users', { method: 'POST', body: JSON.stringify(body) }),
  updateUser: (id: string, body: { fullName?: string; roleName?: RoleName; isActive?: boolean; password?: string }) =>
    apiRequest<AdminUserRecord>(`/users/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteUser: (id: string) => apiRequest<null>(`/users/${id}`, { method: 'DELETE' }),
};
