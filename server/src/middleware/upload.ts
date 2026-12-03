import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import multer from 'multer';
import { env } from '../config/env.js';
import { Errors } from '../utils/AppError.js';

const uploadRoot = process.env.VERCEL
  ? path.join(os.tmpdir(), env.UPLOAD_DIR)
  : path.resolve(process.cwd(), env.UPLOAD_DIR);

try {
  if (!fs.existsSync(uploadRoot)) {
    fs.mkdirSync(uploadRoot, { recursive: true });
  }
} catch {
  // Serverless environments using Cloudflare R2 do not require writable local upload directories
}

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'image/svg+xml',
  'application/pdf',
]);

export const uploadMediaMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: env.MAX_UPLOAD_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(
        Errors.badRequest(
          'Unsupported file type. Allowed: JPEG, PNG, WEBP, GIF, AVIF, SVG, PDF.',
        ),
      );
      return;
    }
    cb(null, true);
  },
});

export { uploadRoot };
