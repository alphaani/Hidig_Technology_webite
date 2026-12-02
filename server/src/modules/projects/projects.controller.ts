import type { Request, Response } from 'express';
import { PublishStatus } from '@prisma/client';
import { z } from 'zod';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { parseListQuery } from '../../utils/queryParams.js';
import { projectsService } from './projects.service.js';

const projectQuerySchema = z.object({
  categorySlug: z.string().trim().optional(),
  status: z.nativeEnum(PublishStatus).optional(),
  featured: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
});

export const projectsController = {
  listPublic: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, projectQuerySchema);
    const { items, meta } = await projectsService.list(query, true);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  getBySlugPublic: asyncHandler(async (req: Request, res: Response) => {
    const item = await projectsService.getBySlug(String(req.params.slug), true);
    return sendSuccess(res, item);
  }),

  listAdmin: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, projectQuerySchema);
    const { items, meta } = await projectsService.list(query, false);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const item = await projectsService.create(req.body, req.user!.id);
    return sendSuccess(res, item, 201, 'Project created');
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const item = await projectsService.update(String(req.params.id), req.body, req.user!.id);
    return sendSuccess(res, item, 200, 'Project updated');
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await projectsService.remove(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'Project deleted');
  }),
};

