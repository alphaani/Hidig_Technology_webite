import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { recordActivity } from '../../services/activityLogService.js';
import { Errors } from '../../utils/AppError.js';
import { authRepository } from './auth.repository.js';
import type { LoginInput } from './auth.validator.js';

function hashToken(token: string) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function signAccessToken(payload: { sub: string; email: string; role: string }) {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions['expiresIn'],
  });
}

function signRefreshToken(payload: { sub: string }) {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions['expiresIn'],
  });
}

export const authService = {
  async login(input: LoginInput) {
    const user = await authRepository.findUserByEmail(input.email.toLowerCase());
    if (!user || !user.isActive) {
      throw Errors.unauthorized('Invalid email or password');
    }

    const validPassword = await bcrypt.compare(input.password, user.passwordHash);
    if (!validPassword) {
      throw Errors.unauthorized('Invalid email or password');
    }

    const accessToken = signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role.name,
    });
    const refreshToken = signRefreshToken({ sub: user.id });

    await authRepository.createRefreshToken({
      tokenHash: hashToken(refreshToken),
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    await authRepository.updateLastLogin(user.id);
    await recordActivity({
      actorId: user.id,
      action: 'LOGIN',
      entityType: 'User',
      entityId: user.id,
      summary: `${user.email} signed into admin portal`,
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role.name,
      },
    };
  },

  async refresh(rawRefreshToken: string | undefined) {
    if (!rawRefreshToken) {
      throw Errors.unauthorized('Refresh token missing');
    }

    let decoded: { sub: string };
    try {
      decoded = jwt.verify(rawRefreshToken, env.JWT_REFRESH_SECRET) as { sub: string };
    } catch {
      throw Errors.unauthorized('Invalid or expired refresh token');
    }

    const tokenHash = hashToken(rawRefreshToken);
    const stored = await authRepository.findRefreshToken(tokenHash);

    if (!stored || stored.revokedAt || stored.expiresAt < new Date() || !stored.user.isActive) {
      throw Errors.unauthorized('Session is no longer valid');
    }

    await authRepository.revokeRefreshToken(tokenHash);

    const newAccessToken = signAccessToken({
      sub: stored.user.id,
      email: stored.user.email,
      role: stored.user.role.name,
    });
    const newRefreshToken = signRefreshToken({ sub: decoded.sub });

    await authRepository.createRefreshToken({
      tokenHash: hashToken(newRefreshToken),
      userId: stored.user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
      user: {
        id: stored.user.id,
        email: stored.user.email,
        fullName: stored.user.fullName,
        role: stored.user.role.name,
      },
    };
  },

  async logout(rawRefreshToken: string | undefined, actorId?: string) {
    if (rawRefreshToken) {
      await authRepository.revokeRefreshToken(hashToken(rawRefreshToken));
    }
    if (actorId) {
      await recordActivity({
        actorId,
        action: 'LOGOUT',
        entityType: 'User',
        entityId: actorId,
        summary: 'User signed out',
      });
    }
  },
};

