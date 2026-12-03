import * as rateLimitNamespace from 'express-rate-limit';

type RateLimitFn = typeof rateLimitNamespace.default;
const rateLimit: RateLimitFn =
  typeof (rateLimitNamespace as { default?: unknown }).default === 'function'
    ? rateLimitNamespace.default
    : (rateLimitNamespace as unknown as RateLimitFn);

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

