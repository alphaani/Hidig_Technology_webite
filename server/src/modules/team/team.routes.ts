import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { validateBody } from '../../middleware/validate.js';
import { teamController } from './team.controller.js';
import { createTeamMemberSchema, updateTeamMemberSchema } from './team.validator.js';

export const teamRouter = Router();

teamRouter.get('/', teamController.listPublic);
teamRouter.get(
  '/admin/all',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  teamController.listAdmin,
);
teamRouter.post(
  '/',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(createTeamMemberSchema),
  teamController.create,
);
teamRouter.patch(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(updateTeamMemberSchema),
  teamController.update,
);
teamRouter.delete(
  '/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  teamController.remove,
);

