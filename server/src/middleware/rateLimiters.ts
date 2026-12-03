import * as rateLimitNamespace from 'express-rate-limit';
import type { Options, RateLimitRequestHandler } from 'express-rate-limit';
import { resolveCallableDefault } from '../utils/resolveCallableDefault.js';

type RateLimitFactory = (passedOptions?: Partial<Options>) => RateLimitRequestHandler;
const rateLimit = resolveCallableDefault<RateLimitFactory>(rateLimitNamespace);

export const generalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many requests from this IP. Please try again shortly.',
    },
  },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'AUTH_RATE_LIMITED',
      message: 'Too many authentication attempts. Please wait 15 minutes.',
    },
  },
});

export const submissionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'SUBMISSION_RATE_LIMITED',
      message: 'Too many submissions received. Please try again later.',
    },
  },
});

