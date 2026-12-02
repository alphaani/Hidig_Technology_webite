import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { validateBody } from '../../middleware/validate.js';
import { settingsController } from './settings.controller.js';
import { upsertSeoSchema, upsertSettingSchema, testEmailSchema } from './settings.validator.js';

export const settingsRouter = Router();

settingsRouter.get('/', settingsController.getSettings);
settingsRouter.get('/seo', settingsController.getAllSeo);
settingsRouter.get('/seo/lookup', settingsController.getSeoByRoute);

settingsRouter.put(
  '/',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(upsertSettingSchema),
  settingsController.upsertSetting,
);

settingsRouter.put(
  '/seo',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  validateBody(upsertSeoSchema),
  settingsController.upsertSeo,
);

settingsRouter.delete(
  '/seo/:id',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  settingsController.deleteSeo,
);

settingsRouter.get(
  '/dashboard/overview',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR),
  settingsController.dashboardOverview,
);

settingsRouter.get(
  '/integrations',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  settingsController.integrationsStatus,
);

settingsRouter.post(
  '/integrations/test-email',
  requireAuth,
  requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN),
  validateBody(testEmailSchema),
  settingsController.sendTestEmail,
);

