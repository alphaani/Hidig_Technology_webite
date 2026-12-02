import { z } from 'zod';

export const uploadMediaMetaSchema = z.object({
  altText: z.string().trim().max(240).optional(),
  folder: z.string().trim().max(60).default('general'),
});

