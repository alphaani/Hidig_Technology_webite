import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { RoleName } from '@prisma/client';
import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { Errors } from '../utils/AppError.js';

export interface AuthenticatedUser {
  id: string;
  email: string;
  fullName: string;
  role: RoleName;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

interface JwtAccessPayload {
  sub: string;
  email: string;
  role: RoleName;
}

function extractAccessToken(req: Request): string | null {
  const cookieToken = req.cookies?.accessToken as string | undefined;
  if (cookieToken) {
    return cookieToken;
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }

  return null;
}

export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const token = extractAccessToken(req);
    if (!token) {
      return next(Errors.unauthorized('Authentication token missing'));
    }

    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtAccessPayload;
    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
      include: { role: true },
    });

    if (!user || !user.isActive) {
      return next(Errors.unauthorized('Invalid or deactivated user session'));
    }

    req.user = {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role.name,
    };

    return next();
  } catch {
    return next(Errors.unauthorized('Invalid or expired authentication token'));
  }
}

export function requireRole(...allowedRoles: RoleName[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(Errors.unauthorized());
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(Errors.forbidden('You do not have permission to perform this action'));
    }
    return next();
  };
}

