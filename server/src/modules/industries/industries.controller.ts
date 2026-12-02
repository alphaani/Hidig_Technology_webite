import type { Request, Response } from 'express';
import { PublishStatus } from '@prisma/client';
import { z } from 'zod';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { parseListQuery } from '../../utils/queryParams.js';
import { industriesService } from './industries.service.js';

const industryQuerySchema = z.object({
  status: z.nativeEnum(PublishStatus).optional(),
});

export const industriesController = {
  listPublic: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, industryQuerySchema);
    const { items, meta } = await industriesService.list(query, true);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  listAdmin: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, industryQuerySchema);
    const { items, meta } = await industriesService.list(query, false);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const item = await industriesService.create(req.body, req.user!.id);
    return sendSuccess(res, item, 201, 'Industry created');
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const item = await industriesService.update(String(req.params.id), req.body, req.user!.id);
    return sendSuccess(res, item, 200, 'Industry updated');
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await industriesService.remove(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'Industry deleted');
  }),
};

