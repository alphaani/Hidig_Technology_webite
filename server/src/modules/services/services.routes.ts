import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { validateBody } from '../../middleware/validate.js';
import { servicesController } from './services.controller.js';
import { createServiceSchema, updateServiceSchema } from './services.validator.js';

export const servicesRouter = Router();

servicesRouter.get('/', servicesController.listPublic);
servicesRouter.get(
  '/admin/all',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  servicesController.listAdmin,
);
servicesRouter.get('/:slug', servicesController.getBySlugPublic);

servicesRouter.post(
  '/',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  validateBody(createServiceSchema),
  servicesController.create,
);
servicesRouter.patch(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  validateBody(updateServiceSchema),
  servicesController.update,
);
servicesRouter.delete(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  servicesController.remove,
);

