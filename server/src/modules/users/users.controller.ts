import type { Request, Response } from 'express';
import { RoleName } from '@prisma/client';
import { z } from 'zod';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { parseListQuery } from '../../utils/queryParams.js';
import { usersService } from './users.service.js';

const userListQuerySchema = z.object({
  role: z.nativeEnum(RoleName).optional(),
  isActive: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
});

export const usersController = {
  list: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, userListQuerySchema);
    const { items, meta } = await usersService.list(query);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const user = await usersService.create(req.body, req.user!.id);
    return sendSuccess(res, user, 201, 'User created');
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const user = await usersService.update(String(req.params.id), req.body, req.user!.id);
    return sendSuccess(res, user, 200, 'User updated');
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await usersService.remove(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'User removed');
  }),
};

