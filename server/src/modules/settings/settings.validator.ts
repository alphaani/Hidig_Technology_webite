import { z } from 'zod';

export const upsertSettingSchema = z.object({
  key: z.string().trim().min(2).max(80),
  value: z.unknown(),
  groupName: z.string().trim().min(2).max(40).default('general'),
});

export const upsertSeoSchema = z.object({
  routePath: z.string().trim().startsWith('/', 'Route path must start with /'),
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().min(5).max(320),
  canonicalUrl: z.string().trim().url().optional().or(z.literal('')),
  ogImageUrl: z.string().trim().optional(),
  noIndex: z.boolean().default(false),
});

export const testEmailSchema = z.object({
  toEmail: z.string().trim().email('Enter a valid destination email address').optional().or(z.literal('')),
});

