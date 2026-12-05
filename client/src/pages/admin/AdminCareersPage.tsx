import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ExternalLink, Pencil, Plus, Trash2, X } from 'lucide-react';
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
  type ApplicationStatus,
  type JobStatus,
} from '@/services/adminApi';
import { cn } from '@/lib/cn';

const JOB_STATUSES: JobStatus[] = ['OPEN', 'PAUSED', 'CLOSED'];
const APP_STATUSES: ApplicationStatus[] = [
  'SUBMITTED',
  'REVIEWING',
  'SHORTLISTED',
  'REJECTED',
  'HIRED',
];

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const emptyJobDraft = {
  id: undefined as string | undefined,
  title: '',
  slug: '',
  department: '',
  location: '',
  employmentType: 'Full-Time',
  summary: '',
  responsibilitiesText: '',
  requirementsText: '',
  status: 'OPEN' as JobStatus,
};

export function AdminCareersPage() {
  const [tab, setTab] = useState<'jobs' | 'applications'>('jobs');
  const [page, setPage] = useState(1);
  const [appStatusFilter, setAppStatusFilter] = useState('');
  const [showNewJob, setShowNewJob] = useState(false);
  const [deleteJobId, setDeleteJobId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [jobDraft, setJobDraft] = useState(emptyJobDraft);
  const queryClient = useQueryClient();

  const jobsQuery = useQuery({
    queryKey: ['admin', 'jobs', page],
    queryFn: async () => await adminApi.listJobs(page),
    enabled: tab === 'jobs',
  });

  const appsQuery = useQuery({
    queryKey: ['admin', 'applications', appStatusFilter, page],
    queryFn: async () => await adminApi.listApplications(appStatusFilter, page),
    enabled: tab === 'applications',
  });

  const saveJobMutation = useMutation({
    mutationFn: () => {
      const payload = {
        title: jobDraft.title,
        slug: jobDraft.slug,
        department: jobDraft.department,
        location: jobDraft.location,
        employmentType: jobDraft.employmentType,
        summary: jobDraft.summary,
        responsibilities: jobDraft.responsibilitiesText
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean),
        requirements: jobDraft.requirementsText
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean),
        status: jobDraft.status,
      };
      return jobDraft.id
        ? adminApi.updateJob(jobDraft.id, payload)
        : adminApi.createJob(payload);
    },
    onSuccess: () => {
      setShowNewJob(false);
      setJobDraft(emptyJobDraft);
      setFeedback({
        tone: 'success',
        message: jobDraft.id ? 'Job opening updated.' : 'Job opening published.',
      });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'jobs'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'jobs'] });
    },
    onError: (err) =>
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to save job opening.',
      }),
  });

  const updateJobStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: JobStatus }) =>
      adminApi.updateJob(id, { status }),
    onSuccess: () => {
      setFeedback({ tone: 'success', message: 'Job status updated.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'jobs'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'jobs'] });
    },
  });

  const deleteJobMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteJob(id),
    onSuccess: () => {
      setDeleteJobId(null);
      setFeedback({ tone: 'success', message: 'Job opening deleted.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'jobs'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'jobs'] });
    },
  });

  const updateAppStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ApplicationStatus }) =>
      adminApi.updateApplicationStatus(id, status),
    onSuccess: () => {
      setFeedback({ tone: 'success', message: 'Applicant status updated.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'applications'] });
    },
  });

  return (
    <div>
      <AdminPageHeader
        eyebrow="RECRUITMENT"
        title="Careers & Applications"
        description="Manage open job roles and review candidate applications."
        actions={
          tab === 'jobs' && (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => {
                setJobDraft(emptyJobDraft);
                setShowNewJob(true);
              }}
            >
              New Job Opening
            </Button>
          )
        }
      />

      {feedback && (
        <AdminFeedbackBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={() => setFeedback(null)}
        />
      )}

      <div className="mb-6 flex gap-2">
        {(['jobs', 'applications'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setTab(t);
              setPage(1);
            }}
            className={cn(
              'rounded-[4px] border px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] cursor-pointer',
              tab === t
                ? 'border-silver-light bg-surface text-text-primary'
                : 'border-border-hairline bg-bg-secondary text-text-muted',
            )}
          >
            {t === 'jobs' ? 'Job Openings' : 'Applications'}
          </button>
        ))}
      </div>

      {tab === 'jobs' && (
        <>
          {showNewJob && (
            <Surface elevation="elevated" reticles padding="lg" className="mb-6 space-y-4">
              <div className="flex items-center justify-between border-b border-border-hairline pb-3">
                <h2 className="text-lg font-medium text-text-primary">
                  {jobDraft.id ? 'Edit Job Opening' : 'Create Job Opening'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowNewJob(false)}
                  className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveJobMutation.mutate();
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs text-silver-light">Job Title *</label>
                    <input
                      required
                      value={jobDraft.title}
                      onChange={(e) => {
                        const nextTitle = e.target.value;
                        setJobDraft((prev) => ({
                          ...prev,
                          title: nextTitle,
                          slug:
                            !prev.id && (!prev.slug || prev.slug === toSlug(prev.title))
                              ? toSlug(nextTitle)
                              : prev.slug,
                        }));
                      }}
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-silver-light">Slug *</label>
                    <input
                      required
                      value={jobDraft.slug}
                      onChange={(e) => setJobDraft({ ...jobDraft, slug: e.target.value })}
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-silver-light">Department *</label>
                    <input
                      required
                      value={jobDraft.department}
                      onChange={(e) => setJobDraft({ ...jobDraft, department: e.target.value })}
                      className={adminInputClass}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs text-silver-light">Location *</label>
                    <input
                      required
                      value={jobDraft.location}
                      onChange={(e) => setJobDraft({ ...jobDraft, location: e.target.value })}
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-silver-light">Employment Type *</label>
                    <input
                      required
                      value={jobDraft.employmentType}
                      onChange={(e) =>
                        setJobDraft({ ...jobDraft, employmentType: e.target.value })
                      }
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-silver-light">Status</label>
                    <select
                      value={jobDraft.status}
                      onChange={(e) =>
                        setJobDraft({ ...jobDraft, status: e.target.value as JobStatus })
                      }
                      className={adminInputClass}
                    >
                      {JOB_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-silver-light">Summary *</label>
                  <textarea
                    required
                    rows={3}
                    value={jobDraft.summary}
                    onChange={(e) => setJobDraft({ ...jobDraft, summary: e.target.value })}
                    className={adminInputClass}
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-silver-light">
                      Responsibilities (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={jobDraft.responsibilitiesText}
                      onChange={(e) =>
                        setJobDraft({ ...jobDraft, responsibilitiesText: e.target.value })
                      }
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-silver-light">
                      Requirements (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={jobDraft.requirementsText}
                      onChange={(e) =>
                        setJobDraft({ ...jobDraft, requirementsText: e.target.value })
                      }
                      className={adminInputClass}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="secondary" size="sm" onClick={() => setShowNewJob(false)}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    isLoading={saveJobMutation.isPending}
                  >
                    {jobDraft.id ? 'Save Opening' : 'Create Opening'}
                  </Button>
                </div>
              </form>
            </Surface>
          )}

          {jobsQuery.isError && (
            <AdminErrorState
              message={
                jobsQuery.error instanceof Error ? jobsQuery.error.message : 'Unable to load jobs.'
              }
            />
          )}

          <Surface elevation="base" padding="none" className="overflow-x-auto">
            {!jobsQuery.data?.data?.length ? (
              <div className="p-8 text-center text-sm text-text-muted">
                No job openings created yet.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
                  <tr>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-hairline">
                  {jobsQuery.data.data.map((job) => (
                    <tr key={job.id} className="hover:bg-bg-secondary/50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-text-primary">{job.title}</p>
                        <p className="text-xs text-text-muted">{job.department}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-silver">
                        {job.location} · {job.employmentType}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={job.status}
                          onChange={(e) =>
                            updateJobStatusMutation.mutate({
                              id: job.id,
                              status: e.target.value as JobStatus,
                            })
                          }
                          className="rounded-[2px] border border-border-hairline bg-bg-primary px-2 py-1 font-mono text-[11px] text-silver-light"
                        >
                          {JOB_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => {
                            setJobDraft({
                              id: job.id,
                              title: job.title,
                              slug: job.slug,
                              department: job.department,
                              location: job.location,
                              employmentType: job.employmentType,
                              summary: job.summary,
                              responsibilitiesText: (job.responsibilities ?? []).join('\n'),
                              requirementsText: (job.requirements ?? []).join('\n'),
                              status: job.status,
                            });
                            setShowNewJob(true);
                          }}
                          className="inline-flex rounded-[4px] p-1.5 text-silver-light hover:bg-surface cursor-pointer"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteJobId(job.id)}
                          className="inline-flex rounded-[4px] p-1.5 text-red-400 hover:bg-red-400/10 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Surface>
          <AdminPagination meta={jobsQuery.data?.meta} onPageChange={setPage} />
        </>
      )}

      {tab === 'applications' && (
        <>
          <div className="mb-4 flex justify-end">
            <select
              value={appStatusFilter}
              onChange={(e) => {
                setAppStatusFilter(e.target.value);
                setPage(1);
              }}
              className="h-10 rounded-[4px] border border-border-hairline bg-bg-secondary px-3 text-sm text-text-primary"
            >
              <option value="">All Statuses</option>
              {APP_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {appsQuery.isError && (
            <AdminErrorState
              message={
                appsQuery.error instanceof Error
                  ? appsQuery.error.message
                  : 'Unable to load applications.'
              }
            />
          )}

          <Surface elevation="base" padding="none" className="overflow-x-auto">
            {!appsQuery.data?.data?.length ? (
              <div className="p-8 text-center text-sm text-text-muted">
                No candidate applications received yet.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
                  <tr>
                    <th className="px-4 py-3">Candidate</th>
                    <th className="px-4 py-3">Discipline / Note</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Review</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-hairline">
                  {appsQuery.data.data.map((app) => (
                    <tr key={app.id} className="hover:bg-bg-secondary/50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-text-primary">{app.fullName}</p>
                        <p className="text-xs text-text-muted">{app.email}</p>
                        {app.portfolioUrl && (
                          <a
                            href={app.portfolioUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-silver-light hover:underline"
                          >
                            <span>Portfolio</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </td>
                      <td className="px-4 py-3 max-w-md">
                        <p className="font-mono text-xs text-silver">{app.discipline}</p>
                        <p className="mt-1 text-xs text-text-muted line-clamp-2">{app.coverNote}</p>
                      </td>
                      <td className="px-4 py-3">
                        <AdminStatusBadge status={app.status} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <select
                          value={app.status}
                          onChange={(e) =>
                            updateAppStatusMutation.mutate({
                              id: app.id,
                              status: e.target.value as ApplicationStatus,
                            })
                          }
                          className="rounded-[2px] border border-border-hairline bg-bg-primary px-2 py-1 font-mono text-[11px] text-silver-light"
                        >
                          {APP_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Surface>
          <AdminPagination meta={appsQuery.data?.meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteJobId)}
        title="Delete Job Opening"
        message="Are you sure you want to delete this job opening?"
        isPending={deleteJobMutation.isPending}
        onCancel={() => setDeleteJobId(null)}
        onConfirm={() => deleteJobId && deleteJobMutation.mutate(deleteJobId)}
      />
    </div>
  );
}

