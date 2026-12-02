import type { Request, Response } from 'express';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { settingsService } from './settings.service.js';

export const settingsController = {
  getSettings: asyncHandler(async (req: Request, res: Response) => {
    const group = typeof req.query.group === 'string' ? req.query.group : undefined;
    const items = await settingsService.getSettings(group);
    return sendSuccess(res, items);
  }),

  upsertSetting: asyncHandler(async (req: Request, res: Response) => {
    const item = await settingsService.upsertSetting(req.body, req.user!.id);
    return sendSuccess(res, item, 200, 'Setting saved');
  }),

  getAllSeo: asyncHandler(async (_req: Request, res: Response) => {
    const items = await settingsService.getAllSeo();
    return sendSuccess(res, items);
  }),

  getSeoByRoute: asyncHandler(async (req: Request, res: Response) => {
    const routePath = typeof req.query.route === 'string' ? req.query.route : '/';
    const item = await settingsService.getSeoByRoute(routePath);
    return sendSuccess(res, item);
  }),

  upsertSeo: asyncHandler(async (req: Request, res: Response) => {
    const item = await settingsService.upsertSeo(req.body, req.user!.id);
    return sendSuccess(res, item, 200, 'SEO metadata saved');
  }),

  deleteSeo: asyncHandler(async (req: Request, res: Response) => {
    await settingsService.deleteSeo(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'SEO entry deleted');
  }),

  dashboardOverview: asyncHandler(async (_req: Request, res: Response) => {
    const overview = await settingsService.getDashboardOverview();
    return sendSuccess(res, overview);
  }),

  integrationsStatus: asyncHandler(async (_req: Request, res: Response) => {
    const status = await settingsService.getIntegrationStatus();
    return sendSuccess(res, status);
  }),

  sendTestEmail: asyncHandler(async (req: Request, res: Response) => {
    const toEmail = typeof req.body?.toEmail === 'string' && req.body.toEmail ? req.body.toEmail : undefined;
    const result = await settingsService.sendTestEmail(toEmail, req.user!.id);
    return sendSuccess(res, result, 200, `Test email sent to ${result.recipient}`);
  }),
};

