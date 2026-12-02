import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, X } from 'lucide-react';
import {
  AdminErrorState,
  AdminFeedbackBanner,
  adminInputClass,
  AdminPageHeader,
  AdminStatusBadge,
  ConfirmDialog,
} from '@/components/admin/AdminUi';
import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import { adminApi, type RoleName } from '@/services/adminApi';

export function AdminUsersPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    roleName: 'EDITOR' as RoleName,
    isActive: true,
  });
  const queryClient = useQueryClient();

  const usersQuery = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: async () => (await adminApi.listUsers()).data,
  });

  const createMutation = useMutation({
    mutationFn: () => adminApi.createUser(form),
    onSuccess: () => {
      setShowCreate(false);
      setForm({ fullName: '', email: '', password: '', roleName: 'EDITOR', isActive: true });
      setFeedback({ tone: 'success', message: 'Staff account created.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
    },
    onError: (err) =>
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to create user.',
      }),
  });

  const updateMutation = useMutation({
    mutationFn: (payload: { id: string; roleName?: RoleName; isActive?: boolean }) =>
      adminApi.updateUser(payload.id, {
        roleName: payload.roleName,
        isActive: payload.isActive,
      }),
    onSuccess: () => {
      setFeedback({ tone: 'success', message: 'User permissions updated.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
    },
    onError: (err) =>
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to update user.',
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteUser(id),
    onSuccess: () => {
      setDeleteId(null);
      setFeedback({ tone: 'success', message: 'User removed.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
    },
    onError: (err) => {
      setDeleteId(null);
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to delete user.',
      });
    },
  });

  const users = usersQuery.data ?? [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="ACCESS CONTROL"
        title="Admin Users & Roles"
        description="Manage staff accounts and role-based access privileges (SUPER_ADMIN, ADMIN, EDITOR)."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setShowCreate(true)}
          >
            Add User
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

      {showCreate && (
        <Surface elevation="elevated" reticles padding="lg" className="mb-8 space-y-4">
          <div className="flex items-center justify-between border-b border-border-hairline pb-3">
            <h2 className="text-lg font-medium text-text-primary">Create Staff Account</h2>
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createMutation.mutate();
            }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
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
              <label className="block text-xs text-silver-light">Email *</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-silver-light">Password (min 8 chars) *</label>
              <input
                required
                minLength={8}
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-silver-light">Role *</label>
              <select
                value={form.roleName}
                onChange={(e) => setForm({ ...form, roleName: e.target.value as RoleName })}
                className={adminInputClass}
              >
                <option value="EDITOR">EDITOR</option>
                <option value="ADMIN">ADMIN</option>
                <option value="SUPER_ADMIN">SUPER_ADMIN</option>
              </select>
            </div>
            <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
              <Button variant="secondary" size="sm" onClick={() => setShowCreate(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={createMutation.isPending}>
                Create User
              </Button>
            </div>
          </form>
        </Surface>
      )}

      {usersQuery.isError && (
        <AdminErrorState
          message={
            usersQuery.error instanceof Error ? usersQuery.error.message : 'Unable to load users.'
          }
        />
      )}

      <Surface elevation="base" padding="none" className="overflow-x-auto">
        {users.length === 0 ? (
          <div className="p-8 text-center text-sm text-text-muted">No users found.</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-bg-secondary/50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-text-primary">{u.fullName}</p>
                    <p className="text-xs text-text-muted">{u.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={u.role.name}
                      onChange={(e) =>
                        updateMutation.mutate({
                          id: u.id,
                          roleName: e.target.value as RoleName,
                        })
                      }
                      className="rounded-[2px] border border-border-hairline bg-bg-primary px-2 py-1 font-mono text-xs text-silver-light"
                    >
                      <option value="EDITOR">EDITOR</option>
                      <option value="ADMIN">ADMIN</option>
                      <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => updateMutation.mutate({ id: u.id, isActive: !u.isActive })}
                      className="cursor-pointer"
                    >
                      <AdminStatusBadge status={u.isActive ? 'OPEN' : 'CLOSED'} />
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setDeleteId(u.id)}
                      className="rounded-[4px] p-1.5 text-red-400 hover:bg-red-400/10 cursor-pointer"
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

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Staff Account"
        message="Remove this admin account? Your active session cannot be deleted."
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />
    </div>
  );
}

