import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Mail, Search, Send, Trash2 } from 'lucide-react';
import {
  AdminErrorState,
  AdminFeedbackBanner,
  adminInputClass,
  AdminPageHeader,
  AdminPagination,
  AdminStatusBadge,
  ConfirmDialog,
} from '@/components/admin/AdminUi';
import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import {
  adminApi,
  type AdminInquiryRecord,
  type InquiryStatus,
} from '@/services/adminApi';

const INQUIRY_STATUSES: InquiryStatus[] = [
  'NEW',
  'CONTACTED',
  'IN_DISCUSSION',
  'QUALIFIED',
  'CLOSED',
];

export function AdminInquiriesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<AdminInquiryRecord | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [statusDraft, setStatusDraft] = useState<InquiryStatus>('NEW');
  const [replySubject, setReplySubject] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['admin', 'inquiries', search, statusFilter, page],
    queryFn: async () => await adminApi.listInquiries(search, statusFilter, page),
  });

  const updateMutation = useMutation({
    mutationFn: (payload: { id: string; status: InquiryStatus; internalNotes: string }) =>
      adminApi.updateInquiry(payload.id, {
        status: payload.status,
        internalNotes: payload.internalNotes,
      }),
    onSuccess: (res) => {
      setSelected(res.data);
      setFeedback({ tone: 'success', message: 'Inquiry updated successfully.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'inquiries'] });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
    },
    onError: (err) => {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to update inquiry.',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteInquiry(id),
    onSuccess: () => {
      setSelected(null);
      setConfirmDeleteId(null);
      setFeedback({ tone: 'success', message: 'Inquiry deleted.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'inquiries'] });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
    },
    onError: (err) => {
      setConfirmDeleteId(null);
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Failed to delete inquiry.',
      });
    },
  });

  const replyMutation = useMutation({
    mutationFn: (payload: { id: string; subject: string; message: string }) =>
      adminApi.replyInquiry(payload.id, {
        subject: payload.subject,
        message: payload.message,
      }),
    onSuccess: (res) => {
      setSelected(res.data.inquiry);
      setStatusDraft(res.data.inquiry.status);
      setNotes(res.data.inquiry.internalNotes || '');
      setReplyMessage('');
      setFeedback({
        tone: 'success',
        message: `Gmail message delivered to ${res.data.recipient}.`,
      });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'inquiries'] });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
    },
    onError: (err) => {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to send Gmail reply.',
      });
    },
  });

  const selectInquiry = (inq: AdminInquiryRecord) => {
    setSelected(inq);
    setStatusDraft(inq.status);
    setNotes(inq.internalNotes || '');
    setReplySubject(`Re: ${inq.subject}`);
    setReplyMessage('');
  };

  const items = data?.data ?? [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="CLIENT INTAKE"
        title="Contact Inquiries"
        description="Review project inquiries, update pipeline status, and record internal notes."
      />

      {feedback && (
        <AdminFeedbackBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={() => setFeedback(null)}
        />
      )}

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, email, subject..."
            className="h-10 w-full rounded-[4px] border border-border-hairline bg-bg-secondary pl-9 pr-3 text-sm text-text-primary focus:border-silver-light focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="h-10 rounded-[4px] border border-border-hairline bg-bg-secondary px-3 text-sm text-text-primary focus:border-silver-light focus:outline-none"
        >
          <option value="">All Statuses</option>
          {INQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </div>

      {isError && (
        <AdminErrorState
          message={error instanceof Error ? error.message : 'Unable to load inquiries.'}
        />
      )}

      {isLoading ? (
        <div className="h-48 animate-pulse rounded-[4px] border border-border-hairline bg-surface/50" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Surface elevation="base" padding="none" className="overflow-x-auto">
              {items.length === 0 ? (
                <div className="p-8 text-center text-sm text-text-muted">No inquiries found.</div>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
                    <tr>
                      <th className="px-4 py-3">Sender</th>
                      <th className="px-4 py-3">Service / Subject</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-hairline">
                    {items.map((inq) => (
                      <tr
                        key={inq.id}
                        onClick={() => selectInquiry(inq)}
                        className={`cursor-pointer transition-colors hover:bg-bg-secondary/60 ${
                          selected?.id === inq.id ? 'bg-surface-elevated' : ''
                        }`}
                      >
                        <td className="px-4 py-3">
                          <p className="font-medium text-text-primary">{inq.fullName}</p>
                          <p className="text-xs text-text-muted">{inq.email}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-text-primary">{inq.subject}</p>
                          <p className="text-xs text-silver">{inq.serviceInterested}</p>
                        </td>
                        <td className="px-4 py-3">
                          <AdminStatusBadge status={inq.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </Surface>
            <AdminPagination meta={data?.meta} onPageChange={setPage} />
          </div>

          <div className="lg:col-span-5">
            {selected ? (
              <Surface elevation="elevated" reticles padding="md" className="space-y-4">
                <div className="flex items-start justify-between gap-2 border-b border-border-hairline pb-3">
                  <div>
                    <h2 className="text-lg font-medium text-text-primary">{selected.subject}</h2>
                    <p className="text-xs text-text-muted">
                      {selected.fullName} · {selected.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selected.id)}
                    aria-label="Delete inquiry"
                    className="rounded-[4px] p-1.5 text-red-400 hover:bg-red-400/10 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <dl className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-text-muted">Service</dt>
                    <dd className="text-text-primary font-medium">{selected.serviceInterested}</dd>
                  </div>
                  <div>
                    <dt className="text-text-muted">Phone</dt>
                    <dd className="text-text-primary">{selected.phone || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-text-muted">Company</dt>
                    <dd className="text-text-primary">{selected.company || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-text-muted">Timeline / Budget</dt>
                    <dd className="text-text-primary">
                      {[selected.timeline, selected.budgetRange].filter(Boolean).join(' · ') || '—'}
                    </dd>
                  </div>
                </dl>

                <div className="rounded-[4px] border border-border-hairline bg-bg-primary p-3 text-sm text-silver-light whitespace-pre-wrap">
                  {selected.message}
                </div>

                <div>
                  <label className="block text-xs font-medium text-silver-light">Status</label>
                  <select
                    value={statusDraft}
                    onChange={(e) => setStatusDraft(e.target.value as InquiryStatus)}
                    className={adminInputClass}
                  >
                    {INQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-silver-light">
                    Internal Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Record follow-up notes..."
                    className={adminInputClass}
                  />
                </div>

                <Button
                  variant="primary"
                  size="sm"
                  isLoading={updateMutation.isPending}
                  onClick={() =>
                    updateMutation.mutate({
                      id: selected.id,
                      status: statusDraft,
                      internalNotes: notes,
                    })
                  }
                >
                  Save Inquiry Update
                </Button>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    replyMutation.mutate({
                      id: selected.id,
                      subject: replySubject,
                      message: replyMessage,
                    });
                  }}
                  className="space-y-3 border-t border-border-hairline pt-4"
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-silver-light">
                    <Mail className="h-3.5 w-3.5 text-silver" />
                    <span>Send Gmail Reply to {selected.email}</span>
                  </div>
                  <div>
                    <label className="block text-[11px] text-text-muted">Email Subject *</label>
                    <input
                      required
                      value={replySubject}
                      onChange={(e) => setReplySubject(e.target.value)}
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-text-muted">Message *</label>
                    <textarea
                      required
                      rows={4}
                      minLength={5}
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      placeholder={`Write your reply to ${selected.fullName}...`}
                      className={adminInputClass}
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="secondary"
                    size="sm"
                    isLoading={replyMutation.isPending}
                    leftIcon={<Send className="h-3.5 w-3.5" />}
                  >
                    Send Gmail Reply
                  </Button>
                </form>
              </Surface>
            ) : (
              <Surface elevation="subtle" padding="md">
                <p className="text-sm text-text-muted">
                  Select an inquiry from the table to inspect details and update status.
                </p>
              </Surface>
            )}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmDeleteId)}
        title="Delete Contact Inquiry"
        message="Are you sure you want to permanently remove this inquiry record?"
        isPending={deleteMutation.isPending}
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => confirmDeleteId && deleteMutation.mutate(confirmDeleteId)}
      />
    </div>
  );
}
