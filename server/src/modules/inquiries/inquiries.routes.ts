import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { submissionLimiter } from '../../middleware/rateLimiters.js';
import { validateBody } from '../../middleware/validate.js';
import { inquiriesController } from './inquiries.controller.js';
import { replyInquirySchema, submitInquirySchema, updateInquirySchema } from './inquiries.validator.js';

export const inquiriesRouter = Router();

inquiriesRouter.post(
  '/',
  submissionLimiter,
  validateBody(submitInquirySchema),
  inquiriesController.submit,
);

inquiriesRouter.get(
  '/',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  inquiriesController.listAdmin,
);
inquiriesRouter.patch(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(updateInquirySchema),
  inquiriesController.update,
);
inquiriesRouter.post(
  '/:id/reply',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(replyInquirySchema),
  inquiriesController.replyEmail,
);
inquiriesRouter.delete(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  inquiriesController.remove,
);

