import { PublishStatus } from '@prisma/client';
import { z } from 'zod';

export const createIndustrySchema = z.object({
  indexCode: z.string().trim().min(1),
  name: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  headline: z.string().trim().min(5),
  summary: z.string().trim().min(10),
  challengesSolved: z.array(z.string().trim()).default([]),
  recommendedServices: z.array(z.string().trim()).default([]),
  sortOrder: z.coerce.number().int().default(0),
  status: z.nativeEnum(PublishStatus).default(PublishStatus.PUBLISHED),
});

export const updateIndustrySchema = createIndustrySchema.partial();

