import bcrypt from 'bcryptjs';
import { Prisma, RoleName } from '@prisma/client';
import { recordActivity } from '../../services/activityLogService.js';
import { Errors } from '../../utils/AppError.js';
import { buildPaginationMeta, buildSafeOrderBy, type PaginationQuery } from '../../utils/queryParams.js';
import { usersRepository } from './users.repository.js';

export const usersService = {
  async list(query: PaginationQuery & { role?: RoleName; isActive?: boolean }) {
    const where: Prisma.UserWhereInput = {
      ...(query.search
        ? {
            OR: [
              { fullName: { contains: query.search, mode: 'insensitive' } },
              { email: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
      ...(query.role ? { role: { name: query.role } } : {}),
      ...(query.isActive !== undefined ? { isActive: query.isActive } : {}),
    };

    const orderBy = buildSafeOrderBy(
      query.sortBy,
      query.sortOrder,
      ['createdAt', 'fullName', 'email', 'lastLoginAt'],
      'createdAt',
    );

    const [items, total] = await usersRepository.findMany({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async create(
    input: { email: string; password: string; fullName: string; roleName: RoleName; isActive: boolean },
    actorId: string,
  ) {
    const role = await usersRepository.findRoleByName(input.roleName);
    if (!role) {
      throw Errors.badRequest(`Role ${input.roleName} does not exist`);
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    const created = await usersRepository.create({
      email: input.email.toLowerCase(),
      fullName: input.fullName,
      passwordHash,
      isActive: input.isActive,
      role: { connect: { id: role.id } },
    });

    await recordActivity({
      actorId,
      action: 'CREATE',
      entityType: 'User',
      entityId: created.id,
      summary: `Created user ${created.email} (${created.role.name})`,
    });

    return created;
  },

  async update(
    id: string,
    input: { fullName?: string; password?: string; roleName?: RoleName; isActive?: boolean },
    actorId: string,
  ) {
    const existing = await usersRepository.findById(id);
    if (!existing) {
      throw Errors.notFound('User');
    }

    const data: Prisma.UserUpdateInput = {
      ...(input.fullName ? { fullName: input.fullName } : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
    };

    if (input.password) {
      data.passwordHash = await bcrypt.hash(input.password, 12);
    }

    if (input.roleName) {
      const role = await usersRepository.findRoleByName(input.roleName);
      if (!role) {
        throw Errors.badRequest(`Role ${input.roleName} does not exist`);
      }
      data.role = { connect: { id: role.id } };
    }

    const updated = await usersRepository.update(id, data);
    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: 'User',
      entityId: id,
      summary: `Updated user ${updated.email}`,
    });

    return updated;
  },

  async remove(id: string, actorId: string) {
    if (id === actorId) {
      throw Errors.badRequest('You cannot delete your own active admin account');
    }
    const deleted = await usersRepository.delete(id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'User',
      entityId: id,
      summary: `Removed user ${deleted.email}`,
    });
    return deleted;
  },
};

