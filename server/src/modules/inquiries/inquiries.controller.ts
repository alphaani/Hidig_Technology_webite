import type { Request, Response } from 'express';
import { InquiryStatus } from '@prisma/client';
import { z } from 'zod';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { parseListQuery } from '../../utils/queryParams.js';
import { inquiriesService } from './inquiries.service.js';

const inquiryQuerySchema = z.object({
  status: z.nativeEnum(InquiryStatus).optional(),
});

export const inquiriesController = {
  submit: asyncHandler(async (req: Request, res: Response) => {
    const result = await inquiriesService.submit(req.body, req.ip);
    return sendSuccess(res, result, 201, 'Inquiry received successfully');
  }),

  listAdmin: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, inquiryQuerySchema);
    const { items, meta } = await inquiriesService.list(query);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const updated = await inquiriesService.update(String(req.params.id), req.body, req.user!.id);
    return sendSuccess(res, updated, 200, 'Inquiry updated');
  }),

  replyEmail: asyncHandler(async (req: Request, res: Response) => {
    const result = await inquiriesService.replyViaEmail(
      String(req.params.id),
      req.body,
      req.user!.id,
      req.user!.fullName,
    );
    return sendSuccess(res, result, 200, `Email sent via Gmail to ${result.recipient}`);
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await inquiriesService.remove(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'Inquiry deleted');
  }),
};

