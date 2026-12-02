import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { submissionLimiter } from '../../middleware/rateLimiters.js';
import { validateBody } from '../../middleware/validate.js';
import { careersController } from './careers.controller.js';
import {
  createJobSchema,
  submitApplicationSchema,
  updateApplicationStatusSchema,
  updateJobSchema,
} from './careers.validator.js';

export const careersRouter = Router();

careersRouter.get('/jobs', careersController.listOpenJobs);
careersRouter.post(
  '/applications',
  submissionLimiter,
  validateBody(submitApplicationSchema),
  careersController.submitApplication,
);

careersRouter.get(
  '/jobs/admin/all',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  careersController.listAdminJobs,
);
careersRouter.post(
  '/jobs',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(createJobSchema),
  careersController.createJob,
);
careersRouter.patch(
  '/jobs/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(updateJobSchema),
  careersController.updateJob,
);
careersRouter.delete(
  '/jobs/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  careersController.removeJob,
);

careersRouter.get(
  '/applications',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  careersController.listApplications,
);
careersRouter.patch(
  '/applications/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(updateApplicationStatusSchema),
  careersController.updateApplicationStatus,
);

