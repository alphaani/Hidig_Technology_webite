import { z } from 'zod';

export const createTeamMemberSchema = z.object({
  fullName: z.string().trim().min(2),
  roleTitle: z.string().trim().min(2),
  department: z.string().trim().optional(),
  bio: z.string().trim().optional(),
  avatarUrl: z.string().trim().optional(),
  linkedinUrl: z.string().trim().url().optional().or(z.literal('')),
  githubUrl: z.string().trim().url().optional().or(z.literal('')),
  sortOrder: z.coerce.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const updateTeamMemberSchema = createTeamMemberSchema.partial();

