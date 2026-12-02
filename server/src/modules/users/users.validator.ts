import { RoleName } from '@prisma/client';
import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  fullName: z.string().trim().min(2, 'Full name is required'),
  roleName: z.nativeEnum(RoleName).default(RoleName.EDITOR),
  isActive: z.boolean().default(true),
});

export const updateUserSchema = z.object({
  fullName: z.string().trim().min(2).optional(),
  password: z.string().min(8).optional(),
  roleName: z.nativeEnum(RoleName).optional(),
  isActive: z.boolean().optional(),
});

