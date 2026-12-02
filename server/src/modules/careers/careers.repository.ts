import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

export const careersRepository = {
  findJobs(params: {
    where: Prisma.JobOpeningWhereInput;
    orderBy: Prisma.JobOpeningOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.jobOpening.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
        include: { _count: { select: { applications: true } } },
      }),
      prisma.jobOpening.count({ where: params.where }),
    ]);
  },

  findJobBySlug(slug: string) {
    return prisma.jobOpening.findUnique({ where: { slug } });
  },

  findJobById(id: string) {
    return prisma.jobOpening.findUnique({ where: { id } });
  },

  createJob(data: Prisma.JobOpeningCreateInput) {
    return prisma.jobOpening.create({ data });
  },

  updateJob(id: string, data: Prisma.JobOpeningUpdateInput) {
    return prisma.jobOpening.update({ where: { id }, data });
  },

  deleteJob(id: string) {
    return prisma.jobOpening.delete({ where: { id } });
  },

  findApplications(params: {
    where: Prisma.JobApplicationWhereInput;
    orderBy: Prisma.JobApplicationOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.jobApplication.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
        include: { job: { select: { id: true, title: true, slug: true } } },
      }),
      prisma.jobApplication.count({ where: params.where }),
    ]);
  },

  findApplicationById(id: string) {
    return prisma.jobApplication.findUnique({ where: { id } });
  },

  createApplication(data: Prisma.JobApplicationUncheckedCreateInput) {
    return prisma.jobApplication.create({ data });
  },

  updateApplication(id: string, data: Prisma.JobApplicationUpdateInput) {
    return prisma.jobApplication.update({ where: { id }, data });
  },
};

