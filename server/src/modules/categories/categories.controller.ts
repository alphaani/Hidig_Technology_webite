import type { Request, Response } from 'express';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { categoriesService } from './categories.service.js';
import { categoryTypeSchema } from './categories.validator.js';

export const categoriesController = {
  list: asyncHandler(async (req: Request, res: Response) => {
    const type = categoryTypeSchema.parse(req.params.type);
    const items = await categoriesService.list(type);
    return sendSuccess(res, items);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const type = categoryTypeSchema.parse(req.params.type);
    const item = await categoriesService.create(type, req.body, req.user!.id);
    return sendSuccess(res, item, 201, 'Category created');
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const type = categoryTypeSchema.parse(req.params.type);
    const item = await categoriesService.update(type, String(req.params.id), req.body, req.user!.id);
    return sendSuccess(res, item, 200, 'Category updated');
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    const type = categoryTypeSchema.parse(req.params.type);
    await categoriesService.remove(type, String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'Category deleted');
  }),
};

