import { ApplicationStatus, JobStatus, Prisma } from '@prisma/client';
import { recordActivity } from '../../services/activityLogService.js';
import { emailService } from '../../services/emailService.js';
import { Errors } from '../../utils/AppError.js';
import { buildPaginationMeta, buildSafeOrderBy, type PaginationQuery } from '../../utils/queryParams.js';
import { careersRepository } from './careers.repository.js';

export const careersService = {
  async listJobs(query: PaginationQuery & { status?: JobStatus }, publicOnly: boolean) {
    const where: Prisma.JobOpeningWhereInput = {
      ...(publicOnly
        ? { status: JobStatus.OPEN }
        : query.status
          ? { status: query.status }
          : {}),
      ...(query.search
        ? {
            OR: [
              { title: { contains: query.search, mode: 'insensitive' } },
              { department: { contains: query.search, mode: 'insensitive' } },
              { location: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const orderBy = buildSafeOrderBy(
      query.sortBy,
      query.sortOrder,
      ['createdAt', 'title', 'department'],
      'createdAt',
    );

    const [items, total] = await careersRepository.findJobs({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async createJob(input: Prisma.JobOpeningCreateInput, actorId: string) {
    const created = await careersRepository.createJob(input);
    await recordActivity({
      actorId,
      action: 'CREATE',
      entityType: 'JobOpening',
      entityId: created.id,
      summary: `Created job opening "${created.title}"`,
    });
    return created;
  },

  async updateJob(id: string, input: Prisma.JobOpeningUpdateInput, actorId: string) {
    const existing = await careersRepository.findJobById(id);
    if (!existing) throw Errors.notFound('Job opening');
    const updated = await careersRepository.updateJob(id, input);
    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: 'JobOpening',
      entityId: id,
      summary: `Updated job opening "${updated.title}"`,
    });
    return updated;
  },

  async removeJob(id: string, actorId: string) {
    const existing = await careersRepository.findJobById(id);
    if (!existing) throw Errors.notFound('Job opening');
    await careersRepository.deleteJob(id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'JobOpening',
      entityId: id,
      summary: `Deleted job opening "${existing.title}"`,
    });
  },

  async submitApplication(input: {
    fullName: string;
    email: string;
    phone?: string;
    discipline: string;
    portfolioUrl?: string;
    resumeUrl?: string;
    coverNote: string;
    jobId?: string;
    websiteTrap?: string;
  }) {
    if (input.websiteTrap) {
      throw Errors.badRequest('Spam verification failed');
    }

    let jobTitle: string | null = null;
    if (input.jobId) {
      const job = await careersRepository.findJobById(input.jobId);
      if (!job || job.status !== JobStatus.OPEN) {
        throw Errors.badRequest('Selected job opening is not accepting applications');
      }
      jobTitle = job.title;
    }

    const created = await careersRepository.createApplication({
      fullName: input.fullName,
      email: input.email.toLowerCase(),
      phone: input.phone || null,
      discipline: input.discipline,
      portfolioUrl: input.portfolioUrl || null,
      resumeUrl: input.resumeUrl || null,
      coverNote: input.coverNote,
      jobId: input.jobId || null,
      status: ApplicationStatus.SUBMITTED,
    });

    await emailService.sendApplicationNotification({
      fullName: created.fullName,
      email: created.email,
      phone: created.phone,
      discipline: created.discipline,
      portfolioUrl: created.portfolioUrl,
      coverNote: created.coverNote,
      jobTitle,
    });

    await recordActivity({
      action: 'APPLICATION_SUBMITTED',
      entityType: 'JobApplication',
      entityId: created.id,
      summary: `New application from ${created.fullName} (${created.discipline})`,
    });

    return { id: created.id, status: created.status, createdAt: created.createdAt };
  },

  async listApplications(query: PaginationQuery & { status?: ApplicationStatus; jobId?: string }) {
    const where: Prisma.JobApplicationWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.jobId ? { jobId: query.jobId } : {}),
      ...(query.search
        ? {
            OR: [
              { fullName: { contains: query.search, mode: 'insensitive' } },
              { email: { contains: query.search, mode: 'insensitive' } },
              { discipline: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const orderBy = buildSafeOrderBy(
      query.sortBy,
      query.sortOrder,
      ['createdAt', 'status', 'fullName'],
      'createdAt',
    );

    const [items, total] = await careersRepository.findApplications({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async updateApplicationStatus(id: string, status: ApplicationStatus, actorId: string) {
    const existing = await careersRepository.findApplicationById(id);
    if (!existing) throw Errors.notFound('Job application');
    const updated = await careersRepository.updateApplication(id, { status });
    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: 'JobApplication',
      entityId: id,
      summary: `Updated application for ${updated.fullName} to ${status}`,
    });
    return updated;
  },
};

