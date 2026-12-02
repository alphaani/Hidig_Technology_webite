import { Router } from 'express';
import { prisma } from '../config/prisma.js';
import { authRouter } from '../modules/auth/auth.routes.js';
import { blogRouter } from '../modules/blog/blog.routes.js';
import { careersRouter } from '../modules/careers/careers.routes.js';
import { categoriesRouter } from '../modules/categories/categories.routes.js';
import { industriesRouter } from '../modules/industries/industries.routes.js';
import { inquiriesRouter } from '../modules/inquiries/inquiries.routes.js';
import { mediaRouter } from '../modules/media/media.routes.js';
import { projectsRouter } from '../modules/projects/projects.routes.js';
import { servicesRouter } from '../modules/services/services.routes.js';
import { settingsRouter } from '../modules/settings/settings.routes.js';
import { teamRouter } from '../modules/team/team.routes.js';
import { usersRouter } from '../modules/users/users.routes.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const v1Router = Router();

v1Router.get('/health', async (_req, res) => {
  let database: 'connected' | 'unreachable' = 'unreachable';
  try {
    await prisma.$queryRaw`SELECT 1`;
    database = 'connected';
  } catch {
    database = 'unreachable';
  }

  return sendSuccess(res, {
    service: 'hidig-technologies-api',
    version: 'v1',
    database,
    timestamp: new Date().toISOString(),
  });
});

v1Router.use('/auth', authRouter);
v1Router.use('/users', usersRouter);
v1Router.use('/categories', categoriesRouter);
v1Router.use('/services', servicesRouter);
v1Router.use('/projects', projectsRouter);
v1Router.use('/industries', industriesRouter);
v1Router.use('/blog', blogRouter);
v1Router.use('/team', teamRouter);
v1Router.use('/inquiries', inquiriesRouter);
v1Router.use('/careers', careersRouter);
v1Router.use('/media', mediaRouter);
v1Router.use('/settings', settingsRouter);

