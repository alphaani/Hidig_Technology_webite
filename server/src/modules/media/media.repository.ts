import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

export const mediaRepository = {
  findMany(params: {
    where: Prisma.MediaWhereInput;
    orderBy: Prisma.MediaOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.media.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
      }),
      prisma.media.count({ where: params.where }),
    ]);
  },

  findById(id: string) {
    return prisma.media.findUnique({ where: { id } });
  },

  create(data: Prisma.MediaCreateInput) {
    return prisma.media.create({ data });
  },

  remove(id: string) {
    return prisma.media.delete({ where: { id } });
  },
};

