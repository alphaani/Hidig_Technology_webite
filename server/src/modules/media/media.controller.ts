import type { Request, Response } from 'express';
import { z } from 'zod';
import { mediaStorageService } from '../../services/mediaStorageService.js';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { parseListQuery } from '../../utils/queryParams.js';
import { mediaService } from './media.service.js';
import { uploadMediaMetaSchema } from './media.validator.js';

const mediaQuerySchema = z.object({
  folder: z.string().trim().optional(),
});

export const mediaController = {
  streamR2Asset: asyncHandler(async (req: Request, res: Response) => {
    const key = String(req.params[0] || '');
    const asset = await mediaStorageService.getFromCloudflareR2(key);
    res.setHeader('Content-Type', asset.contentType);
    res.setHeader('Cache-Control', asset.cacheControl);
    res.send(asset.buffer);
  }),

  status: asyncHandler(async (_req: Request, res: Response) => {
    return sendSuccess(res, mediaService.getStorageStatus());
  }),

  list: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, mediaQuerySchema);
    const { items, meta } = await mediaService.list(query);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  upload: asyncHandler(async (req: Request, res: Response) => {
    const meta = uploadMediaMetaSchema.parse(req.body);
    const created = await mediaService.createFromUpload(req.file, meta, req.user!.id);
    return sendSuccess(res, created, 201, 'File uploaded successfully');
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await mediaService.remove(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'Media deleted');
  }),
};
