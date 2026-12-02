import { InquiryStatus } from '@prisma/client';
import { z } from 'zod';

export const submitInquirySchema = z.object({
  fullName: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().trim().optional(),
  company: z.string().trim().optional(),
  serviceInterested: z.string().trim().min(2),
  budgetRange: z.string().trim().optional(),
  timeline: z.string().trim().optional(),
  subject: z.string().trim().min(3),
  message: z.string().trim().min(15),
  websiteTrap: z.string().max(0).optional(),
});

export const updateInquirySchema = z.object({
  status: z.nativeEnum(InquiryStatus).optional(),
  internalNotes: z.string().trim().optional(),
});

export const replyInquirySchema = z.object({
  subject: z.string().trim().min(2, 'Email subject is required').max(160),
  message: z.string().trim().min(5, 'Email message must be at least 5 characters').max(4000),
});

