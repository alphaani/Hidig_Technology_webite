import { Router } from 'express';
import { RoleName } from '@prisma/client';
import { requireAuth, requireRole } from '../../middleware/authMiddleware.js';
import { validateBody } from '../../middleware/validate.js';
import { usersController } from './users.controller.js';
import { createUserSchema, updateUserSchema } from './users.validator.js';

export const usersRouter = Router();

usersRouter.use(requireAuth, requireRole(RoleName.SUPER_ADMIN, RoleName.ADMIN));

usersRouter.get('/', usersController.list);
usersRouter.post('/', validateBody(createUserSchema), usersController.create);
usersRouter.patch('/:id', validateBody(updateUserSchema), usersController.update);
usersRouter.delete('/:id', usersController.remove);

