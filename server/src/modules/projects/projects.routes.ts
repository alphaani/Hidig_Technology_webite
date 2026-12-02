import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { validateBody } from '../../middleware/validate.js';
import { projectsController } from './projects.controller.js';
import { createProjectSchema, updateProjectSchema } from './projects.validator.js';

export const projectsRouter = Router();

projectsRouter.get('/', projectsController.listPublic);
projectsRouter.get(
  '/admin/all',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  projectsController.listAdmin,
);
projectsRouter.get('/:slug', projectsController.getBySlugPublic);

projectsRouter.post(
  '/',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  validateBody(createProjectSchema),
  projectsController.create,
);
projectsRouter.patch(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  validateBody(updateProjectSchema),
  projectsController.update,
);
projectsRouter.delete(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  projectsController.remove,
);

