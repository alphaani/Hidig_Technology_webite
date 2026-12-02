import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { validateBody } from '../../middleware/validate.js';
import { categoriesController } from './categories.controller.js';
import { createCategorySchema, updateCategorySchema } from './categories.validator.js';

export const categoriesRouter = Router();

categoriesRouter.get('/:type', categoriesController.list);

categoriesRouter.post(
  '/:type',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  validateBody(createCategorySchema),
  categoriesController.create,
);
categoriesRouter.patch(
  '/:type/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  validateBody(updateCategorySchema),
  categoriesController.update,
);
categoriesRouter.delete(
  '/:type/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  categoriesController.remove,
);

