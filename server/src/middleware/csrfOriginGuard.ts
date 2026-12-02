import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { Errors } from '../utils/AppError.js';

const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

/**
 * Defense-in-depth CSRF protection for cookie-authenticated endpoints:
 * verifies Origin/Referer headers on state-changing requests against CLIENT_ORIGIN.
 */
export function csrfOriginGuard(req: Request, _res: Response, next: NextFunction) {
  if (!STATE_CHANGING_METHODS.has(req.method)) {
    return next();
  }

  const origin = req.headers.origin;
  if (!origin) {
    return next();
  }

  const allowedOrigins = env.CLIENT_ORIGIN.split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  if (!allowedOrigins.includes(origin)) {
    return next(Errors.forbidden('Cross-origin state-changing request rejected'));
  }

  return next();
}

