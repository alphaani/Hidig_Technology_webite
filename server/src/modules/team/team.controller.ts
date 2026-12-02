import type { Request, Response } from 'express';
import { z } from 'zod';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { parseListQuery } from '../../utils/queryParams.js';
import { teamService } from './team.service.js';

const teamQuerySchema = z.object({
  isPublished: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
});

export const teamController = {
  listPublic: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, teamQuerySchema);
    const { items, meta } = await teamService.list(query, true);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  listAdmin: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, teamQuerySchema);
    const { items, meta } = await teamService.list(query, false);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const item = await teamService.create(req.body, req.user!.id);
    return sendSuccess(res, item, 201, 'Team member added');
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const item = await teamService.update(String(req.params.id), req.body, req.user!.id);
    return sendSuccess(res, item, 200, 'Team member updated');
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await teamService.remove(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'Team member removed');
  }),
};

