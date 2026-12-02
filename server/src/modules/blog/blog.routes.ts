import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { validateBody } from '../../middleware/validate.js';
import { blogController } from './blog.controller.js';
import { createBlogPostSchema, updateBlogPostSchema } from './blog.validator.js';

export const blogRouter = Router();

blogRouter.get('/', blogController.listPublic);
blogRouter.get(
  '/admin/all',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  blogController.listAdmin,
);
blogRouter.get('/:slug', blogController.getBySlugPublic);

blogRouter.post(
  '/',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  validateBody(createBlogPostSchema),
  blogController.create,
);
blogRouter.patch(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  validateBody(updateBlogPostSchema),
  blogController.update,
);
blogRouter.delete(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  blogController.remove,
);

