import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { Errors } from '../utils/AppError.js';

interface InquiryNotificationPayload {
  fullName: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  serviceInterested: string;
  subject: string;
  message: string;
}

interface InquiryEmailResult {
  adminNotified: boolean;
  clientAcknowledged: boolean;
}

interface AdminReplyPayload {
  toEmail: string;
  clientName: string;
  subject: string;
  message: string;
  staffName?: string;
}

interface ApplicationNotificationPayload {
  fullName: string;
  email: string;
  phone?: string | null;
  discipline: string;
  portfolioUrl?: string | null;
  coverNote: string;
  jobTitle?: string | null;
}

export interface EmailIntegrationStatus {
  configured: boolean;
  provider: 'gmail' | 'smtp' | 'unconfigured';
  senderEmail: string | null;
  receiverEmail: string | null;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatWhatsAppUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('https://wa.me/') || trimmed.startsWith('http://wa.me/')) {
    return trimmed;
  }
  let digits = trimmed.replace(/[^0-9]/g, '');
  if (!digits) return null;
  if (digits.startsWith('0') && (digits.length === 10 || digits.length === 9)) {
    digits = `254${digits.slice(1)}`;
  }
  return `https://wa.me/${digits}`;
}

function wrapBrandedHtml(title: string, bodyHtml: string): string {
  return `
  <div style="margin:0;padding:24px;background-color:#F4F6F9;font-family:'Segoe UI',Arial,sans-serif;color:#0A1B30;">
    <table role="presentation" style="max-width:600px;margin:0 auto;width:100%;border-collapse:collapse;background:#FFFFFF;border:1px solid #D4DCE5;border-radius:4px;overflow:hidden;">
      <tr>
        <td style="background:#071629;padding:22px 28px;border-bottom:2px solid #C0C6CE;">
          <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#C0C6CE;">HIDIG TECHNOLOGIES // WAJIR, KENYA</p>
          <h1 style="margin:6px 0 0;font-size:18px;font-weight:600;color:#FFFFFF;">${escapeHtml(title)}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:26px 28px;font-size:14px;line-height:1.65;color:#1F2D3D;">
          ${bodyHtml}
        </td>
      </tr>
      <tr>
        <td style="background:#F8FAFC;padding:16px 28px;border-top:1px solid #E1E5EA;font-size:12px;color:#526174;">
          Sent securely by <strong>HIDIG Technologies</strong> · Wajir, Kenya
        </td>
      </tr>
    </table>
  </div>`;
}

class EmailService {
  private getCredentials(): {
    provider: 'gmail' | 'smtp' | 'unconfigured';
    senderEmail: string | null;
    receiverEmail: string | null;
  } {
    if (env.GMAIL_USER && env.GMAIL_APP_PASSWORD) {
      return {
        provider: 'gmail',
        senderEmail: env.GMAIL_USER,
        receiverEmail: env.CONTACT_RECEIVER_EMAIL || env.GMAIL_USER,
      };
    }

    if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS) {
      const isGmailSmtp = env.SMTP_HOST.toLowerCase().includes('gmail');
      return {
        provider: isGmailSmtp ? 'gmail' : 'smtp',
        senderEmail: env.SMTP_USER,
        receiverEmail: env.CONTACT_RECEIVER_EMAIL || env.SMTP_USER,
      };
    }

    return {
      provider: 'unconfigured',
      senderEmail: null,
      receiverEmail: env.CONTACT_RECEIVER_EMAIL || null,
    };
  }

  getIntegrationStatus(): EmailIntegrationStatus {
    const creds = this.getCredentials();
    return {
      configured: creds.provider !== 'unconfigured',
      provider: creds.provider,
      senderEmail: creds.senderEmail,
      receiverEmail: creds.receiverEmail,
    };
  }

  private createTransporter() {
    if (env.GMAIL_USER && env.GMAIL_APP_PASSWORD) {
      return {
        senderEmail: env.GMAIL_USER,
        transporter: nodemailer.createTransport({
          service: 'gmail',
          host: 'smtp.gmail.com',
          port: 465,
          secure: true,
          auth: {
            user: env.GMAIL_USER,
            pass: env.GMAIL_APP_PASSWORD.replace(/\s+/g, ''),
          },
        }),
      };
    }

    if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS) {
      return {
        senderEmail: env.SMTP_USER,
        transporter: nodemailer.createTransport({
          host: env.SMTP_HOST,
          port: env.SMTP_PORT ?? 465,
          secure: (env.SMTP_PORT ?? 465) === 465,
          auth: {
            user: env.SMTP_USER,
            pass: env.SMTP_PASS,
          },
        }),
      };
    }

    return null;
  }

  private async getCompanyWhatsAppInfo(): Promise<{ number: string; url: string | null }> {
    try {
      const setting = await prisma.websiteSetting.findUnique({
        where: { key: 'contact_info' },
      });
      const val = (setting?.value as Record<string, unknown> | undefined) || {};
      const raw = typeof val.whatsapp === 'string' ? val.whatsapp.trim() : '';
      return {
        number: raw,
        url: formatWhatsAppUrl(raw),
      };
    } catch {
      return { number: '', url: null };
    }
  }

  async sendInquiryNotification(payload: InquiryNotificationPayload): Promise<InquiryEmailResult> {
    const mailConfig = this.createTransporter();
    const recipient = env.CONTACT_RECEIVER_EMAIL || mailConfig?.senderEmail;

    if (!mailConfig || !recipient) {
      if (env.NODE_ENV !== 'test') {
        console.info('[EmailService] Gmail/SMTP not configured; inquiry persisted in PostgreSQL.');
      }
      return { adminNotified: false, clientAcknowledged: false };
    }

    let adminNotified = false;
    let clientAcknowledged = false;

    try {
      await mailConfig.transporter.sendMail({
        from: `"HIDIG Technologies Portal" <${mailConfig.senderEmail}>`,
        to: recipient,
        replyTo: payload.email,
        subject: `[HIDIG Inquiry] ${payload.subject} — ${payload.serviceInterested}`,
        text: [
          `New inquiry received via HIDIG Technologies website:`,
          `Name: ${payload.fullName}`,
          `Email: ${payload.email}`,
          payload.phone ? `Phone: ${payload.phone}` : null,
          payload.company ? `Organization: ${payload.company}` : null,
          `Service Required: ${payload.serviceInterested}`,
          `Subject: ${payload.subject}`,
          '',
          payload.message,
        ]
          .filter(Boolean)
          .join('\n'),
        html: wrapBrandedHtml(
          `New Client Inquiry — ${payload.serviceInterested}`,
          `
            <p style="margin-top:0;">A new client inquiry has been submitted on the <strong>HIDIG Technologies</strong> website:</p>
            <table role="presentation" style="width:100%;border-collapse:collapse;margin:16px 0;font-size:13px;">
              <tr><td style="padding:6px 0;color:#526174;width:140px;"><strong>Full Name</strong></td><td style="padding:6px 0;">${escapeHtml(payload.fullName)}</td></tr>
              <tr><td style="padding:6px 0;color:#526174;"><strong>Client Email</strong></td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color:#071629;">${escapeHtml(payload.email)}</a></td></tr>
              ${payload.phone ? `<tr><td style="padding:6px 0;color:#526174;"><strong>Phone</strong></td><td style="padding:6px 0;">${escapeHtml(payload.phone)}</td></tr>` : ''}
              ${payload.company ? `<tr><td style="padding:6px 0;color:#526174;"><strong>Organization</strong></td><td style="padding:6px 0;">${escapeHtml(payload.company)}</td></tr>` : ''}
              <tr><td style="padding:6px 0;color:#526174;"><strong>Service Required</strong></td><td style="padding:6px 0;">${escapeHtml(payload.serviceInterested)}</td></tr>
            </table>
            <div style="padding:14px 16px;background:#F4F6F9;border-left:3px solid #071629;white-space:pre-line;">${escapeHtml(payload.message)}</div>
          `,
        ),
      });
      adminNotified = true;
    } catch (error) {
      console.error('[EmailService] Failed to notify company Gmail:', error);
    }

    // Automatic confirmation message back to the client
    const waInfo = await this.getCompanyWhatsAppInfo();
    try {
      await mailConfig.transporter.sendMail({
        from: `"HIDIG Technologies" <${mailConfig.senderEmail}>`,
        to: payload.email,
        replyTo: recipient,
        subject: `Confirmation: Your message has reached HIDIG Technologies`,
        text: [
          `Hello ${payload.fullName},`,
          '',
          `This is an automatic confirmation that your message has reached HIDIG Technologies.`,
          `Service Requested: ${payload.serviceInterested}`,
          `Reference Subject: ${payload.subject}`,
          '',
          'Our engineering and advisory team has received your inquiry and will reply to you shortly.',
          waInfo.url ? `You can also reach us on WhatsApp: ${waInfo.number} (${waInfo.url})` : null,
          '',
          'Best regards,',
          'HIDIG Technologies',
          'Wajir, Kenya',
        ]
          .filter(Boolean)
          .join('\n'),
        html: wrapBrandedHtml(
          'Your Message Reached HIDIG Technologies',
          `
            <p style="margin-top:0;">Hello <strong>${escapeHtml(payload.fullName)}</strong>,</p>
            <p>Thank you for contacting <strong>HIDIG Technologies</strong>. This message confirms that your inquiry has safely reached our team.</p>
            <table role="presentation" style="width:100%;border-collapse:collapse;margin:16px 0;background:#F8FAFC;border:1px solid #E1E5EA;font-size:13px;">
              <tr><td style="padding:8px 12px;color:#526174;width:140px;"><strong>Service</strong></td><td style="padding:8px 12px;">${escapeHtml(payload.serviceInterested)}</td></tr>
              <tr><td style="padding:8px 12px;color:#526174;"><strong>Reference</strong></td><td style="padding:8px 12px;">${escapeHtml(payload.subject)}</td></tr>
            </table>
            <p>One of our specialists will review your requirements and respond to your email shortly.</p>
            ${
              waInfo.url
                ? `<p style="margin:18px 0;">For faster follow-up, you can also chat with us directly on WhatsApp: <a href="${escapeHtml(waInfo.url)}" style="color:#071629;font-weight:600;">${escapeHtml(waInfo.number || 'Open WhatsApp')}</a></p>`
                : ''
            }
            <p style="margin-bottom:0;">Best regards,<br/><strong>HIDIG Technologies Team</strong><br/>Wajir, Kenya</p>
          `,
        ),
      });
      clientAcknowledged = true;
    } catch (error) {
      console.error('[EmailService] Failed to send confirmation email to client:', error);
    }

    return { adminNotified, clientAcknowledged };
  }

  async sendAdminReplyToClient(payload: AdminReplyPayload): Promise<{ sent: boolean; recipient: string }> {
    const mailConfig = this.createTransporter();
    const sender = mailConfig?.senderEmail;
    const replyTo = env.CONTACT_RECEIVER_EMAIL || sender;

    if (!mailConfig || !sender) {
      throw Errors.badRequest(
        'Gmail is not configured. Add GMAIL_USER and GMAIL_APP_PASSWORD in .env to send emails.',
      );
    }

    try {
      await mailConfig.transporter.sendMail({
        from: `"HIDIG Technologies" <${sender}>`,
        to: payload.toEmail,
        replyTo: replyTo || sender,
        subject: payload.subject,
        text: [
          `Hello ${payload.clientName},`,
          '',
          payload.message,
          '',
          'Best regards,',
          payload.staffName ? `${payload.staffName} — HIDIG Technologies` : 'HIDIG Technologies Team',
          'Wajir, Kenya',
        ].join('\n'),
        html: wrapBrandedHtml(
          payload.subject,
          `
            <p style="margin-top:0;">Hello <strong>${escapeHtml(payload.clientName)}</strong>,</p>
            <div style="margin:16px 0;white-space:pre-line;color:#1F2D3D;">${escapeHtml(payload.message)}</div>
            <p style="margin-bottom:0;">Best regards,<br/><strong>${escapeHtml(
              payload.staffName ? `${payload.staffName} · HIDIG Technologies` : 'HIDIG Technologies Team',
            )}</strong><br/>Wajir, Kenya</p>
          `,
        ),
      });
      return { sent: true, recipient: payload.toEmail };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'SMTP delivery failed';
      if (
        msg.includes('535') ||
        msg.toLowerCase().includes('badcredentials') ||
        msg.toLowerCase().includes('invalid login')
      ) {
        throw Errors.badRequest(
          'Gmail rejected the credentials (535-5.7.8). Verify GMAIL_USER and GMAIL_APP_PASSWORD in .env.',
        );
      }
      throw Errors.badRequest(`Unable to send Gmail reply: ${msg}`);
    }
  }

  async sendApplicationNotification(payload: ApplicationNotificationPayload): Promise<boolean> {
    const mailConfig = this.createTransporter();
    const recipient = env.CONTACT_RECEIVER_EMAIL || mailConfig?.senderEmail;

    if (!mailConfig || !recipient) {
      return false;
    }

    try {
      await mailConfig.transporter.sendMail({
        from: `"HIDIG Careers Portal" <${mailConfig.senderEmail}>`,
        to: recipient,
        replyTo: payload.email,
        subject: `[HIDIG Application] ${payload.fullName} — ${payload.jobTitle || payload.discipline}`,
        text: [
          `New application submitted via HIDIG Technologies Careers:`,
          `Applicant: ${payload.fullName}`,
          `Email: ${payload.email}`,
          payload.phone ? `Phone: ${payload.phone}` : null,
          `Discipline: ${payload.discipline}`,
          payload.jobTitle ? `Role: ${payload.jobTitle}` : null,
          payload.portfolioUrl ? `Portfolio: ${payload.portfolioUrl}` : null,
          '',
          payload.coverNote,
        ]
          .filter(Boolean)
          .join('\n'),
      });
      return true;
    } catch (error) {
      console.error('[EmailService] Failed to send application notification:', error);
      return false;
    }
  }

  async sendTestEmail(toEmail?: string): Promise<{ sent: boolean; recipient: string | null; provider: string }> {
    const mailConfig = this.createTransporter();
    const status = this.getIntegrationStatus();
    const recipient = toEmail || status.receiverEmail;

    if (!mailConfig || !recipient) {
      return { sent: false, recipient, provider: status.provider };
    }

    await mailConfig.transporter.verify();
    await mailConfig.transporter.sendMail({
      from: `"HIDIG Technologies" <${mailConfig.senderEmail}>`,
      to: recipient,
      subject: '[HIDIG Technologies] Gmail Notification Connection Verified',
      text: 'This confirmation verifies that HIDIG Technologies is successfully connected to Gmail SMTP for inquiries and replies.',
      html: wrapBrandedHtml(
        'Gmail Integration Verified',
        `
          <p style="margin-top:0;">This is an automated verification email from the <strong>HIDIG Technologies Admin Portal</strong>.</p>
          <p>Your <strong>${escapeHtml(status.provider.toUpperCase())}</strong> mail configuration is connected and ready to receive inquiries, send automatic client confirmations, and dispatch admin replies.</p>
        `,
      ),
    });

    return { sent: true, recipient, provider: status.provider };
  }
}

export const emailService = new EmailService();
