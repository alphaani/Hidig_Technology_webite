import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

export const teamRepository = {
  findMany(params: {
    where: Prisma.TeamMemberWhereInput;
    orderBy: Prisma.TeamMemberOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.teamMember.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
      }),
      prisma.teamMember.count({ where: params.where }),
    ]);
  },

  findById(id: string) {
    return prisma.teamMember.findUnique({ where: { id } });
  },

  create(data: Prisma.TeamMemberCreateInput) {
    return prisma.teamMember.create({ data });
  },

  update(id: string, data: Prisma.TeamMemberUpdateInput) {
    return prisma.teamMember.update({ where: { id }, data });
  },

  remove(id: string) {
    return prisma.teamMember.delete({ where: { id } });
  },
};

