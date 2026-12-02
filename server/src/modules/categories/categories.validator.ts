import { z } from 'zod';

export const categoryTypeSchema = z.enum(['service', 'project', 'blog', 'tag']);
export type CategoryType = z.infer<typeof categoryTypeSchema>;

export const createCategorySchema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  slug: z.string().trim().min(2).optional(),
  description: z.string().trim().optional(),
  sortOrder: z.coerce.number().int().optional(),
});

export const updateCategorySchema = createCategorySchema.partial();

