import { useEffect, type ReactNode } from 'react';
import { AlertCircle, CheckCircle2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import { cn } from '@/lib/cn';
import type { PaginationMeta } from '@/lib/apiClient';

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
          {eyebrow}
        </span>
        <h1 className="mt-1.5 type-h1 text-text-primary">{title}</h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm text-text-muted">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

export function AdminStatusBadge({ status }: { status: string }) {
  const toneMap: Record<string, string> = {
    PUBLISHED: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    OPEN: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    QUALIFIED: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    HIRED: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    NEW: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
    SUBMITTED: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
    CONTACTED: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    IN_DISCUSSION: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    REVIEWING: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    SHORTLISTED: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    SCHEDULED: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
    DRAFT: 'border-silver/30 bg-surface text-silver',
    PAUSED: 'border-silver/30 bg-surface text-silver',
    CLOSED: 'border-border-hairline bg-bg-primary text-text-muted',
    ARCHIVED: 'border-border-hairline bg-bg-primary text-text-muted',
    REJECTED: 'border-red-400/30 bg-red-400/10 text-red-300',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[2px] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em]',
        toneMap[status] ?? 'border-border-hairline bg-bg-primary text-silver',
      )}
    >
      {status.replace(/_/g, ' ')}
    </span>
  );
}

export function AdminErrorState({ message }: { message: string }) {
  return (
    <Surface elevation="base" padding="md" className="border-red-400/30">
      <div className="flex items-start gap-3 text-sm text-red-300">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p className="font-medium">Unable to load data from backend API</p>
          <p className="mt-1 text-xs text-text-muted">{message}</p>
        </div>
      </div>
    </Surface>
  );
}

export function AdminFeedbackBanner({
  tone,
  message,
  onDismiss,
}: {
  tone: 'success' | 'error';
  message: string;
  onDismiss?: () => void;
}) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'mb-5 flex items-center justify-between gap-3 rounded-[4px] border px-4 py-3 text-xs',
        tone === 'success'
          ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
          : 'border-red-400/30 bg-red-400/10 text-red-200',
      )}
    >
      <div className="flex items-center gap-2.5">
        {tone === 'success' ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        ) : (
          <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
        )}
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="rounded-[2px] p-0.5 hover:bg-white/10 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export function AdminPagination({
  meta,
  onPageChange,
}: {
  meta?: PaginationMeta;
  onPageChange: (page: number) => void;
}) {
  if (!meta || meta.totalPages <= 1) return null;

  return (
    <div className="mt-4 flex items-center justify-between border-t border-border-hairline pt-4 text-xs text-text-muted">
      <span className="font-mono">
        Page {meta.page} of {meta.totalPages} · {meta.total} total records
      </span>
      <div className="flex items-center gap-2">
        <Button
          variant="subtle"
          size="sm"
          disabled={meta.page <= 1}
          onClick={() => onPageChange(meta.page - 1)}
          leftIcon={<ChevronLeft className="h-3.5 w-3.5" />}
        >
          Prev
        </Button>
        <Button
          variant="subtle"
          size="sm"
          disabled={meta.page >= meta.totalPages}
          onClick={() => onPageChange(meta.page + 1)}
          rightIcon={<ChevronRight className="h-3.5 w-3.5" />}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm Delete',
  isPending = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  isPending?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isPending) onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, isPending, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
    >
      <Surface elevation="elevated" reticles padding="lg" className="w-full max-w-md space-y-4">
        <h2 id="confirm-dialog-title" className="text-lg font-medium text-text-primary">
          {title}
        </h2>
        <p className="text-sm text-text-muted">{message}</p>
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="secondary" size="sm" onClick={onCancel} disabled={isPending}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            isLoading={isPending}
            onClick={onConfirm}
            className="bg-red-500 border-red-500 text-white hover:bg-red-600"
          >
            {confirmLabel}
          </Button>
        </div>
      </Surface>
    </div>
  );
}

export const adminInputClass =
  'mt-1 w-full rounded-[4px] border border-border-hairline bg-bg-primary px-3 py-2 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-silver-light focus:outline-none';
