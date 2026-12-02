import type { Request, Response } from 'express';
import { ApplicationStatus, JobStatus } from '@prisma/client';
import { z } from 'zod';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { parseListQuery } from '../../utils/queryParams.js';
import { careersService } from './careers.service.js';

const jobQuerySchema = z.object({
  status: z.nativeEnum(JobStatus).optional(),
});

const appQuerySchema = z.object({
  status: z.nativeEnum(ApplicationStatus).optional(),
  jobId: z.string().uuid().optional(),
});

export const careersController = {
  listOpenJobs: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, jobQuerySchema);
    const { items, meta } = await careersService.listJobs(query, true);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  listAdminJobs: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, jobQuerySchema);
    const { items, meta } = await careersService.listJobs(query, false);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  createJob: asyncHandler(async (req: Request, res: Response) => {
    const job = await careersService.createJob(req.body, req.user!.id);
    return sendSuccess(res, job, 201, 'Job opening created');
  }),

  updateJob: asyncHandler(async (req: Request, res: Response) => {
    const job = await careersService.updateJob(String(req.params.id), req.body, req.user!.id);
    return sendSuccess(res, job, 200, 'Job opening updated');
  }),

  removeJob: asyncHandler(async (req: Request, res: Response) => {
    await careersService.removeJob(String(req.params.id), req.user!.id);
    return sendSuccess(res, null, 200, 'Job opening deleted');
  }),

  submitApplication: asyncHandler(async (req: Request, res: Response) => {
    const result = await careersService.submitApplication(req.body);
    return sendSuccess(res, result, 201, 'Application submitted successfully');
  }),

  listApplications: asyncHandler(async (req: Request, res: Response) => {
    const query = parseListQuery(req.query, appQuerySchema);
    const { items, meta } = await careersService.listApplications(query);
    return sendSuccess(res, items, 200, undefined, meta);
  }),

  updateApplicationStatus: asyncHandler(async (req: Request, res: Response) => {
    const updated = await careersService.updateApplicationStatus(
      String(req.params.id),
      req.body.status,
      req.user!.id,
    );
    return sendSuccess(res, updated, 200, 'Application status updated');
  }),
};

