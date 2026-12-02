import { ApplicationStatus, JobStatus } from '@prisma/client';
import { z } from 'zod';

export const createJobSchema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  department: z.string().trim().min(2),
  location: z.string().trim().min(2),
  employmentType: z.string().trim().min(2),
  summary: z.string().trim().min(10),
  responsibilities: z.array(z.string().trim()).default([]),
  requirements: z.array(z.string().trim()).default([]),
  status: z.nativeEnum(JobStatus).default(JobStatus.OPEN),
});

export const updateJobSchema = createJobSchema.partial();

export const submitApplicationSchema = z.object({
  fullName: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().trim().optional(),
  discipline: z.string().trim().min(2),
  portfolioUrl: z.string().trim().url().optional().or(z.literal('')),
  resumeUrl: z.string().trim().optional(),
  coverNote: z.string().trim().min(20),
  jobId: z.string().uuid().optional(),
  websiteTrap: z.string().max(0).optional(),
});

export const updateApplicationStatusSchema = z.object({
  status: z.nativeEnum(ApplicationStatus),
});

