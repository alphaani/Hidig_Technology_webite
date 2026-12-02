import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { validateBody } from '../../middleware/validate.js';
import { industriesController } from './industries.controller.js';
import { createIndustrySchema, updateIndustrySchema } from './industries.validator.js';

export const industriesRouter = Router();

industriesRouter.get('/', industriesController.listPublic);
industriesRouter.get(
  '/admin/all',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  industriesController.listAdmin,
);
industriesRouter.post(
  '/',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(createIndustrySchema),
  industriesController.create,
);
industriesRouter.patch(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(updateIndustrySchema),
  industriesController.update,
);
industriesRouter.delete(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  industriesController.remove,
);

