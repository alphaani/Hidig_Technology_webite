import { InquiryStatus, Prisma } from '@prisma/client';
import { recordActivity } from '../../services/activityLogService.js';
import { emailService } from '../../services/emailService.js';
import { Errors } from '../../utils/AppError.js';
import { buildPaginationMeta, buildSafeOrderBy, type PaginationQuery } from '../../utils/queryParams.js';
import { inquiriesRepository } from './inquiries.repository.js';

export const inquiriesService = {
  async submit(
    input: {
      fullName: string;
      email: string;
      phone?: string;
      company?: string;
      serviceInterested: string;
      budgetRange?: string;
      timeline?: string;
      subject: string;
      message: string;
      websiteTrap?: string;
    },
    ipAddress?: string,
  ) {
    if (input.websiteTrap) {
      throw Errors.badRequest('Spam verification failed');
    }

    const created = await inquiriesRepository.create({
      fullName: input.fullName,
      email: input.email.toLowerCase(),
      phone: input.phone || null,
      company: input.company || null,
      serviceInterested: input.serviceInterested,
      budgetRange: input.budgetRange || null,
      timeline: input.timeline || null,
      subject: input.subject,
      message: input.message,
      status: InquiryStatus.NEW,
      ipAddress: ipAddress || null,
    });

    const emailResult = await emailService.sendInquiryNotification({
      fullName: created.fullName,
      email: created.email,
      phone: created.phone,
      company: created.company,
      serviceInterested: created.serviceInterested,
      subject: created.subject,
      message: created.message,
    });

    await recordActivity({
      action: 'INQUIRY_SUBMITTED',
      entityType: 'ContactInquiry',
      entityId: created.id,
      summary: `New inquiry from ${created.fullName} (${created.serviceInterested})`,
    });

    return {
      id: created.id,
      status: created.status,
      createdAt: created.createdAt,
      adminNotified: emailResult.adminNotified,
      clientAcknowledged: emailResult.clientAcknowledged,
    };
  },

  async list(query: PaginationQuery & { status?: InquiryStatus }) {
    const where: Prisma.ContactInquiryWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.search
        ? {
            OR: [
              { fullName: { contains: query.search, mode: 'insensitive' } },
              { email: { contains: query.search, mode: 'insensitive' } },
              { subject: { contains: query.search, mode: 'insensitive' } },
              { company: { contains: query.search, mode: 'insensitive' } },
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

    const [items, total] = await inquiriesRepository.findMany({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async update(
    id: string,
    input: { status?: InquiryStatus; internalNotes?: string },
    actorId: string,
  ) {
    const existing = await inquiriesRepository.findById(id);
    if (!existing) throw Errors.notFound('Inquiry');
    const updated = await inquiriesRepository.update(id, input);
    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: 'ContactInquiry',
      entityId: id,
      summary: `Updated inquiry ${updated.subject} (${updated.status})`,
    });
    return updated;
  },

  async replyViaEmail(
    id: string,
    input: { subject: string; message: string },
    actorId: string,
    actorName?: string,
  ) {
    const existing = await inquiriesRepository.findById(id);
    if (!existing) throw Errors.notFound('Inquiry');

    const result = await emailService.sendAdminReplyToClient({
      toEmail: existing.email,
      clientName: existing.fullName,
      subject: input.subject,
      message: input.message,
      staffName: actorName,
    });

    const timestamp = new Date().toISOString();
    const noteLine = `[Gmail Sent ${timestamp}] Subject: ${input.subject}\n${input.message}`;
    const combinedNotes = existing.internalNotes
      ? `${existing.internalNotes}\n\n${noteLine}`
      : noteLine;

    const updated = await inquiriesRepository.update(id, {
      status: existing.status === InquiryStatus.NEW ? InquiryStatus.CONTACTED : existing.status,
      internalNotes: combinedNotes,
    });

    await recordActivity({
      actorId,
      action: 'EMAIL_REPLY',
      entityType: 'ContactInquiry',
      entityId: id,
      summary: `Sent Gmail reply to ${existing.email} ("${input.subject}")`,
    });

    return {
      ...result,
      inquiry: updated,
    };
  },

  async remove(id: string, actorId: string) {
    const existing = await inquiriesRepository.findById(id);
    if (!existing) throw Errors.notFound('Inquiry');
    await inquiriesRepository.remove(id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'ContactInquiry',
      entityId: id,
      summary: `Deleted inquiry "${existing.subject}"`,
    });
  },
};

