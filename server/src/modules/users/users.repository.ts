import { Prisma, RoleName } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

const userSafeSelect = {
  id: true,
  email: true,
  fullName: true,
  isActive: true,
  lastLoginAt: true,
  createdAt: true,
  updatedAt: true,
  role: {
    select: {
      id: true,
      name: true,
    },
  },
} satisfies Prisma.UserSelect;

export const usersRepository = {
  findMany(params: {
    where: Prisma.UserWhereInput;
    orderBy: Prisma.UserOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.user.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
        select: userSafeSelect,
      }),
      prisma.user.count({ where: params.where }),
    ]);
  },

  findById(id: string) {
    return prisma.user.findUnique({ where: { id }, select: userSafeSelect });
  },

  findRoleByName(name: RoleName) {
    return prisma.role.findUnique({ where: { name } });
  },

  create(data: Prisma.UserCreateInput) {
    return prisma.user.create({ data, select: userSafeSelect });
  },

  update(id: string, data: Prisma.UserUpdateInput) {
    return prisma.user.update({ where: { id }, data, select: userSafeSelect });
  },

  delete(id: string) {
    return prisma.user.delete({ where: { id }, select: { id: true, email: true } });
  },
};

