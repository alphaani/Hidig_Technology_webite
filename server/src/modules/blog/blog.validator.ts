import { BlogStatus } from '@prisma/client';
import { z } from 'zod';

export const createBlogPostSchema = z.object({
  title: z.string().trim().min(3),
  slug: z.string().trim().min(3),
  excerpt: z.string().trim().min(10),
  content: z.record(z.unknown()),
  coverImageUrl: z.string().trim().optional(),
  readingMinutes: z.coerce.number().int().min(1).default(4),
  featured: z.boolean().default(false),
  isSampleContent: z.boolean().default(false),
  status: z.nativeEnum(BlogStatus).default(BlogStatus.DRAFT),
  publishedAt: z.coerce.date().optional(),
  scheduledFor: z.coerce.date().optional(),
  seoTitle: z.string().trim().optional(),
  seoDescription: z.string().trim().optional(),
  categoryId: z.string().uuid(),
  tagIds: z.array(z.string().uuid()).optional(),
});

export const updateBlogPostSchema = createBlogPostSchema.partial();

