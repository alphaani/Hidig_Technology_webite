import { PublishStatus } from '@prisma/client';
import { z } from 'zod';

export const createServiceSchema = z.object({
  indexCode: z.string().trim().min(1),
  title: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  shortDescription: z.string().trim().min(10),
  intro: z.string().trim().min(10),
  problemSolved: z.string().trim().min(10),
  whatWeProvide: z.array(z.string().trim().min(1)).default([]),
  keyFeatures: z.array(z.string().trim().min(1)).default([]),
  benefits: z.array(z.string().trim().min(1)).default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
  iconName: z.string().trim().default('Code2'),
  status: z.nativeEnum(PublishStatus).default(PublishStatus.PUBLISHED),
  sortOrder: z.coerce.number().int().default(0),
  categoryId: z.string().uuid(),
});

export const updateServiceSchema = createServiceSchema.partial();

