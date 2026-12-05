import type { Request, Response } from 'express';
import { sendSuccess } from '../../utils/apiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { authService } from './auth.service.js';

function isCrossOriginHttps(req: Request, isHttps: boolean): boolean {
  if (!isHttps) return false;
  const origin = req.headers.origin;
  const host = req.get('x-forwarded-host') || req.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host !== host;
  } catch {
    return false;
  }
}

function getCookieBaseOptions(req: Request) {
  const forwardedProto = req.get('x-forwarded-proto')?.split(',')[0]?.trim().toLowerCase();
  const isHttps = req.secure || forwardedProto === 'https';

  return {
    httpOnly: true,
    sameSite: isCrossOriginHttps(req, isHttps) ? ('none' as const) : ('lax' as const),
    secure: isHttps,
    path: '/',
  };
}

function setAuthCookies(req: Request, res: Response, accessToken: string, refreshToken: string) {
  const base = getCookieBaseOptions(req);
  res.cookie('accessToken', accessToken, {
    ...base,
    maxAge: 15 * 60 * 1000,
  });
  res.cookie('refreshToken', refreshToken, {
    ...base,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export const authController = {
  login: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.login(req.body);
    setAuthCookies(req, res, result.accessToken, result.refreshToken);
    return sendSuccess(res, { user: result.user }, 200, 'Signed in successfully');
  }),

  refresh: asyncHandler(async (req: Request, res: Response) => {
    const rawRefreshToken = req.cookies?.refreshToken as string | undefined;
    const result = await authService.refresh(rawRefreshToken);
    setAuthCookies(req, res, result.accessToken, result.refreshToken);
    return sendSuccess(res, { user: result.user }, 200, 'Session refreshed');
  }),

  logout: asyncHandler(async (req: Request, res: Response) => {
    const rawRefreshToken = req.cookies?.refreshToken as string | undefined;
    await authService.logout(rawRefreshToken, req.user?.id);
    const base = getCookieBaseOptions(req);
    res.clearCookie('accessToken', base);
    res.clearCookie('refreshToken', base);
    return sendSuccess(res, null, 200, 'Signed out successfully');
  }),

  me: asyncHandler(async (req: Request, res: Response) => {
    return sendSuccess(res, { user: req.user });
  }),
};

