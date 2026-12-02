import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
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
import { MediaPickerField } from '@/components/admin/MediaPickerField';
import { adminApi, type AdminTeamMemberRecord } from '@/services/adminApi';

interface TeamForm {
  id?: string;
  fullName: string;
  roleTitle: string;
  department: string;
  bio: string;
  avatarUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  sortOrder: number;
  isPublished: boolean;
}

const emptyMember: TeamForm = {
  fullName: '',
  roleTitle: '',
  department: '',
  bio: '',
  avatarUrl: '',
  linkedinUrl: '',
  githubUrl: '',
  sortOrder: 0,
  isPublished: true,
};

export function AdminTeamPage() {
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<TeamForm | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['admin', 'team', page],
    queryFn: async () => await adminApi.listTeam('', page),
  });

  const saveMutation = useMutation({
    mutationFn: (state: TeamForm) => {
      const payload = {
        fullName: state.fullName,
        roleTitle: state.roleTitle,
        department: state.department || undefined,
        bio: state.bio || undefined,
        avatarUrl: state.avatarUrl || undefined,
        linkedinUrl: state.linkedinUrl || undefined,
        githubUrl: state.githubUrl || undefined,
        sortOrder: Number(state.sortOrder),
        isPublished: state.isPublished,
      };
      return state.id ? adminApi.updateTeam(state.id, payload) : adminApi.createTeam(payload);
    },
    onSuccess: () => {
      setForm(null);
      setFeedback({ tone: 'success', message: 'Team member saved.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'team'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'team'] });
    },
    onError: (err) =>
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to save team member.',
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteTeam(id),
    onSuccess: () => {
      setDeleteId(null);
      setFeedback({ tone: 'success', message: 'Team member removed.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'team'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'team'] });
    },
    onError: (err) => {
      setDeleteId(null);
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to delete team member.',
      });
    },
  });

  const openEdit = (m: AdminTeamMemberRecord) => {
    setForm({
      id: m.id,
      fullName: m.fullName,
      roleTitle: m.roleTitle,
      department: m.department || '',
      bio: m.bio || '',
      avatarUrl: (m as AdminTeamMemberRecord & { avatarUrl?: string | null }).avatarUrl || '',
      linkedinUrl: m.linkedinUrl || '',
      githubUrl: m.githubUrl || '',
      sortOrder: m.sortOrder,
      isPublished: m.isPublished,
    });
  };

  const items = query.data?.data ?? [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="LEADERSHIP & STAFF"
        title="Team Members"
        description="Publish and organize authentic HIDIG Technologies staff profiles."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setForm(emptyMember)}
          >
            Add Team Member
          </Button>
        }
      />

      {feedback && (
        <AdminFeedbackBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={() => setFeedback(null)}
        />
      )}

      {form && (
        <Surface elevation="elevated" reticles padding="lg" className="mb-8 space-y-4">
          <div className="flex items-center justify-between border-b border-border-hairline pb-3">
            <h2 className="text-lg font-medium text-text-primary">
              {form.id ? 'Edit Member' : 'Add Team Member'}
            </h2>
            <button
              type="button"
              onClick={() => setForm(null)}
              className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveMutation.mutate(form);
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs text-silver-light">Full Name *</label>
                <input
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Role Title *</label>
                <input
                  required
                  value={form.roleTitle}
                  onChange={(e) => setForm({ ...form, roleTitle: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Department</label>
                <input
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className={adminInputClass}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-silver-light">Bio</label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className={adminInputClass}
              />
            </div>
            <div>
              <MediaPickerField
                label="Profile Portrait Photo (Optional)"
                value={form.avatarUrl}
                onChange={(url) => setForm({ ...form, avatarUrl: url })}
                folder="team"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs text-silver-light">LinkedIn URL</label>
                <input
                  type="url"
                  value={form.linkedinUrl}
                  onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">GitHub URL</label>
                <input
                  type="url"
                  value={form.githubUrl}
                  onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-xs text-silver-light cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  />
                  <span>Published on About Page</span>
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" size="sm" onClick={() => setForm(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={saveMutation.isPending}>
                Save Member
              </Button>
            </div>
          </form>
        </Surface>
      )}

      {query.isError && (
        <AdminErrorState
          message={query.error instanceof Error ? query.error.message : 'Unable to load team'}
        />
      )}

      <Surface elevation="base" padding="none" className="overflow-x-auto">
        {items.length === 0 ? (
          <div className="p-8 text-center text-sm text-text-muted">No team members published yet.</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Role / Department</th>
                <th className="px-4 py-3">Visibility</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {items.map((m) => (
                <tr key={m.id} className="hover:bg-bg-secondary/50">
                  <td className="px-4 py-3 font-medium text-text-primary">{m.fullName}</td>
                  <td className="px-4 py-3 text-xs text-silver">
                    {m.roleTitle} {m.department ? `· ${m.department}` : ''}
                  </td>
                  <td className="px-4 py-3">
                    <AdminStatusBadge status={m.isPublished ? 'PUBLISHED' : 'DRAFT'} />
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => openEdit(m)}
                      className="inline-flex rounded-[4px] p-1.5 text-silver-light hover:bg-surface cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteId(m.id)}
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
      <AdminPagination meta={query.data?.meta} onPageChange={setPage} />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Remove Team Member"
        message="Remove this profile from PostgreSQL?"
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />
    </div>
  );
}

