import { z } from 'zod';

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
  search: z.string().trim().max(120).optional(),
  sortBy: z.string().trim().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;

export function parseListQuery<T extends z.ZodRawShape>(
  rawQuery: unknown,
  extraSchema?: z.ZodObject<T>,
) {
  const schema = extraSchema ? paginationQuerySchema.merge(extraSchema) : paginationQuerySchema;
  return schema.parse(rawQuery);
}

export function buildPaginationMeta(page: number, limit: number, total: number) {
  return {
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export function buildSafeOrderBy(
  sortBy: string | undefined,
  sortOrder: 'asc' | 'desc',
  allowedFields: readonly string[],
  defaultField = 'createdAt',
): Record<string, 'asc' | 'desc'> {
  const field = sortBy && allowedFields.includes(sortBy) ? sortBy : defaultField;
  return { [field]: sortOrder };
}

