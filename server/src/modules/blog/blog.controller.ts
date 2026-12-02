import type { Request, Response } from 'express';
import { BlogStatus } from '@prisma/client';
import { z } from 'zod';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { parseListQuery } from '../../utils/queryParams.js';
import { blogService } from './blog.service.js';

const blogQuerySchema = z.object({
  categorySlug: z.string().trim().optional(),
  status: z.nativeEnum(BlogStatus).optional(),
  featured: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
});

export const blogController = {
  listPublic: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, blogQuerySchema);
    const { items, meta } = await blogService.list(query, true);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  getBySlugPublic: asyncHandler(async (req: Request, res: Response) => {
    const item = await blogService.getBySlug(String(req.params.slug), true);
    return sendSuccess(res, item);
  }),

  listAdmin: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, blogQuerySchema);
    const { items, meta } = await blogService.list(query, false);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const item = await blogService.create(req.body, req.user!.id);
    return sendSuccess(res, item, 201, 'Article created');
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const item = await blogService.update(String(req.params.id), req.body, req.user!.id);
    return sendSuccess(res, item, 200, 'Article updated');
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await blogService.remove(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'Article deleted');
  }),
};

