import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';
import {
  AdminErrorState,
  AdminPageHeader,
} from '@/components/admin/AdminUi';
import { Surface } from '@/components/ui/Surface';
import { usePageMeta } from '@/hooks/usePageMeta';
import { adminApi } from '@/services/adminApi';

export function AdminOverviewPage() {
  usePageMeta({
    title: 'Admin Overview',
    description: 'HIDIG Technologies Admin Dashboard Overview.',
    path: '/admin',
  });

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['admin', 'overview'],
    queryFn: async () => (await adminApi.getOverview()).data,
  });

  const statTiles = data
    ? [
        { label: 'Total Projects', value: data.counts.totalProjects, to: '/admin/projects' },
        { label: 'Published Projects', value: data.counts.publishedProjects, to: '/admin/projects' },
        { label: 'Draft Projects', value: data.counts.draftProjects, to: '/admin/projects' },
        { label: 'Total Inquiries', value: data.counts.totalInquiries, to: '/admin/inquiries' },
        { label: 'New Inquiries', value: data.counts.newInquiries, to: '/admin/inquiries' },
        { label: 'Published Insights', value: data.counts.publishedBlogPosts, to: '/admin/blog' },
        { label: 'Published Services', value: data.counts.publishedServices, to: '/admin/services' },
      ]
    : [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="DASHBOARD // REAL-TIME DATABASE METRICS"
        title="Overview"
        description="Live summary counts and recent activity directly from PostgreSQL."
      />

      {isLoading && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-[4px] border border-border-hairline bg-surface/50"
            />
          ))}
        </div>
      )}

      {isError && (
        <AdminErrorState
          message={error instanceof Error ? error.message : 'Failed to load dashboard overview.'}
        />
      )}

      {data && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statTiles.map((tile) => (
              <Link key={tile.label} to={tile.to} className="group">
                <Surface
                  elevation="base"
                  padding="md"
                  className="h-full transition-colors group-hover:border-border-strong"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                      {tile.label}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-text-muted group-hover:text-silver-light" />
                  </div>
                  <p className="mt-4 font-display text-3xl font-semibold text-text-primary">
                    {tile.value}
                  </p>
                </Surface>
              </Link>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Edit Homepage & Contact', to: '/admin/settings' },
              { label: 'Manage Services (01–08)', to: '/admin/services' },
              { label: 'Manage Portfolio & Photos', to: '/admin/projects' },
              { label: 'Upload Cloudflare Media', to: '/admin/media' },
            ].map((action) => (
              <Link
                key={action.to}
                to={action.to}
                className="flex items-center justify-between rounded-[4px] border border-border-hairline bg-bg-secondary px-4 py-3 text-xs font-medium text-silver-light transition-colors hover:border-silver-light hover:text-text-primary"
              >
                <span>{action.label}</span>
                <ArrowRight className="h-3.5 w-3.5 text-silver" />
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-silver mb-4">
              Recent Activity Log
            </h2>
            {data.recentActivity.length === 0 ? (
              <Surface elevation="subtle" padding="md">
                <p className="text-sm text-text-muted">No recorded activity yet.</p>
              </Surface>
            ) : (
              <Surface elevation="base" padding="none" className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
                    <tr>
                      <th className="px-4 py-3">Action</th>
                      <th className="px-4 py-3">Entity</th>
                      <th className="px-4 py-3">Summary</th>
                      <th className="px-4 py-3">Actor</th>
                      <th className="px-4 py-3">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-hairline">
                    {data.recentActivity.map((log) => (
                      <tr key={log.id} className="hover:bg-bg-secondary/40">
                        <td className="px-4 py-3 font-mono text-xs text-silver-light">
                          {log.action}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-text-muted">
                          {log.entityType}
                        </td>
                        <td className="px-4 py-3 text-text-primary">{log.summary}</td>
                        <td className="px-4 py-3 text-xs text-text-muted">
                          {log.actor ? log.actor.fullName : 'Public / System'}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-text-muted whitespace-nowrap">
                          {new Date(log.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Surface>
            )}
          </div>
        </>
      )}
    </div>
  );
}

