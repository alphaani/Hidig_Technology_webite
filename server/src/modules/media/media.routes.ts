import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { uploadMediaMiddleware } from '../../middleware/upload.js';
import { mediaController } from './media.controller.js';

export const mediaRouter = Router();

// Public signed R2 asset stream (serves photos stored in Cloudflare R2 even if r2.dev public access is disabled)
mediaRouter.get('/r2/*', mediaController.streamR2Asset);

mediaRouter.use(requireAuth, requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.EDITOR));

mediaRouter.get('/status', mediaController.status);
mediaRouter.get('/', mediaController.list);
mediaRouter.post('/', uploadMediaMiddleware.single('file'), mediaController.upload);
mediaRouter.delete('/:id', requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN), mediaController.remove);
