import path from 'node:path';
import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config({ path: path.resolve(process.cwd(), '../.env') });
dotenv.config();

function extractR2AccountId(endpoint?: string): string | undefined {
  if (!endpoint) return undefined;
  const match = endpoint.match(/^https?:\/\/([a-z0-9]+)\.r2\.cloudflarestorage\.com/i);
  return match?.[1];
}

function normalizePublicUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return undefined;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  JWT_ACCESS_SECRET: z
    .string()
    .min(16, 'JWT_ACCESS_SECRET must be at least 16 characters')
    .default('dev-only-access-secret-replace-in-production'),
  JWT_REFRESH_SECRET: z
    .string()
    .min(16, 'JWT_REFRESH_SECRET must be at least 16 characters')
    .default('dev-only-refresh-secret-replace-in-production'),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  GMAIL_USER: z.string().email().optional().or(z.literal('')),
  GMAIL_APP_PASSWORD: z.string().optional(),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().int().positive().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  CONTACT_RECEIVER_EMAIL: z.string().email().optional().or(z.literal('')),
  MEDIA_STORAGE_PROVIDER: z
    .enum(['auto', 'local', 'cloudflare-r2', 'cloudflare-images'])
    .default('auto'),
  CLOUDFLARE_R2_ACCOUNT_ID: z.string().optional(),
  CLOUDFLARE_R2_ACCESS_KEY_ID: z.string().optional(),
  CLOUDFLARE_R2_SECRET_ACCESS_KEY: z.string().optional(),
  CLOUDFLARE_R2_BUCKET: z.string().optional(),
  CLOUDFLARE_R2_PUBLIC_URL: z.string().optional(),
  CLOUDFLARE_IMAGES_ACCOUNT_ID: z.string().optional(),
  CLOUDFLARE_IMAGES_API_TOKEN: z.string().optional(),
  CLOUDFLARE_IMAGES_DELIVERY_URL: z.string().optional(),
  UPLOAD_DIR: z.string().default('uploads'),
  MAX_UPLOAD_BYTES: z.coerce.number().int().positive().default(10 * 1024 * 1024),
});

const parsed = envSchema.safeParse({
  ...process.env,
  DATABASE_URL:
    process.env.DATABASE_URL ||
    (process.env.VERCEL
      ? ''
      : 'postgresql://postgres@localhost:5432/hidig_technologies?schema=public'),
  GMAIL_USER: process.env.GMAIL_USER || process.env.EMAIL_USER || '',
  GMAIL_APP_PASSWORD: process.env.GMAIL_APP_PASSWORD || process.env.EMAIL_PASS || '',
  CONTACT_RECEIVER_EMAIL:
    process.env.CONTACT_RECEIVER_EMAIL || process.env.GMAIL_USER || process.env.EMAIL_USER || '',
  CLOUDFLARE_R2_ACCOUNT_ID:
    process.env.CLOUDFLARE_R2_ACCOUNT_ID || extractR2AccountId(process.env.R2_ENDPOINT),
  CLOUDFLARE_R2_ACCESS_KEY_ID:
    process.env.CLOUDFLARE_R2_ACCESS_KEY_ID || process.env.R2_ACCESS_KEY_ID,
  CLOUDFLARE_R2_SECRET_ACCESS_KEY:
    process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY || process.env.R2_SECRET_ACCESS_KEY,
  CLOUDFLARE_R2_BUCKET: process.env.CLOUDFLARE_R2_BUCKET || process.env.R2_BUCKET_NAME,
  CLOUDFLARE_R2_PUBLIC_URL: normalizePublicUrl(
    process.env.CLOUDFLARE_R2_PUBLIC_URL || process.env.R2_PUBLIC_DOMAIN,
  ),
});

if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

if (
  parsed.data.NODE_ENV === 'production' &&
  (parsed.data.JWT_ACCESS_SECRET.startsWith('dev-only') ||
    parsed.data.JWT_REFRESH_SECRET.startsWith('dev-only'))
) {
  console.error('FATAL: Default development JWT secrets cannot be used in production.');
  process.exit(1);
}

export const env = parsed.data;
