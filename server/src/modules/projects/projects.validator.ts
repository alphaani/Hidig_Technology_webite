import { PublishStatus } from '@prisma/client';
import { z } from 'zod';

export const createProjectSchema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  shortDescription: z.string().trim().min(10),
  overview: z.string().trim().min(10),
  challenge: z.string().trim().min(10),
  solution: z.string().trim().min(10),
  industry: z.string().trim().min(2),
  projectType: z.string().trim().min(2),
  projectDate: z.coerce.date().optional(),
  externalUrl: z.string().trim().url().optional().or(z.literal('')),
  coverImageUrl: z.string().trim().optional(),
  galleryUrls: z.array(z.string().trim()).default([]),
  technologies: z.array(z.string().trim()).default([]),
  deliverables: z.array(z.string().trim()).default([]),
  isDemoShowcase: z.boolean().default(false),
  featured: z.boolean().default(false),
  status: z.nativeEnum(PublishStatus).default(PublishStatus.DRAFT),
  categoryId: z.string().uuid(),
});

export const updateProjectSchema = createProjectSchema.partial();

