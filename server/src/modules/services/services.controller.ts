import type { Request, Response } from 'express';
import { PublishStatus } from '@prisma/client';
import { z } from 'zod';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { parseListQuery } from '../../utils/queryParams.js';
import { servicesService } from './services.service.js';

const serviceQuerySchema = z.object({
  categorySlug: z.string().trim().optional(),
  status: z.nativeEnum(PublishStatus).optional(),
});

export const servicesController = {
  listPublic: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, serviceQuerySchema);
    const { items, meta } = await servicesService.list(query, true);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  getBySlugPublic: asyncHandler(async (req: Request, res: Response) => {
    const item = await servicesService.getBySlug(String(req.params.slug), true);
    return sendSuccess(res, item);
  }),

  listAdmin: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, serviceQuerySchema);
    const { items, meta } = await servicesService.list(query, false);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const item = await servicesService.create(req.body, req.user!.id);
    return sendSuccess(res, item, 201, 'Service created');
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const item = await servicesService.update(String(req.params.id), req.body, req.user!.id);
    return sendSuccess(res, item, 200, 'Service updated');
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await servicesService.remove(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'Service deleted');
  }),
};

