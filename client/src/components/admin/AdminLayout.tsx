import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Briefcase,
  Building2,
  ExternalLink,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  Shield,
  Tags,
  Users,
  X,
} from 'lucide-react';
import { HidigLogo } from '@/components/brand/HidigLogo';
import { cn } from '@/lib/cn';
import { adminApi, type RoleName } from '@/services/adminApi';

interface AdminNavItem {
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
  end?: boolean;
  allowedRoles: RoleName[];
}

const ALL_ROLES: RoleName[] = ['SUPER_ADMIN', 'ADMIN', 'EDITOR'];
const ADMIN_ONLY: RoleName[] = ['SUPER_ADMIN', 'ADMIN'];

const adminNavItems: AdminNavItem[] = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true, allowedRoles: ALL_ROLES },
  { label: 'Inquiries', to: '/admin/inquiries', icon: Mail, allowedRoles: ADMIN_ONLY },
  { label: 'Services', to: '/admin/services', icon: Layers, allowedRoles: ALL_ROLES },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban, allowedRoles: ALL_ROLES },
  { label: 'Blog / Insights', to: '/admin/blog', icon: FileText, allowedRoles: ALL_ROLES },
  { label: 'Categories & Tags', to: '/admin/categories', icon: Tags, allowedRoles: ALL_ROLES },
  { label: 'Industries', to: '/admin/industries', icon: Building2, allowedRoles: ADMIN_ONLY },
  { label: 'Team', to: '/admin/team', icon: Users, allowedRoles: ADMIN_ONLY },
  { label: 'Careers & Applicants', to: '/admin/careers', icon: Briefcase, allowedRoles: ADMIN_ONLY },
  { label: 'Media Library', to: '/admin/media', icon: ImageIcon, allowedRoles: ALL_ROLES },
  { label: 'Settings & SEO', to: '/admin/settings', icon: Settings, allowedRoles: ALL_ROLES },
  { label: 'Admin Users', to: '/admin/users', icon: Shield, allowedRoles: ADMIN_ONLY },
];

export function AdminLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!mobileSidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileSidebarOpen]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['admin', 'me'],
    queryFn: async () => {
      const res = await adminApi.me();
      return res.data.user;
    },
    retry: false,
  });

  const handleLogout = async () => {
    await adminApi.logout().catch(() => undefined);
    queryClient.clear();
    navigate('/admin/login', { replace: true });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg-primary text-text-primary">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-silver">
          <span className="h-2 w-2 animate-pulse rounded-full bg-silver-light" />
          <span>Verifying Admin Session...</span>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return <Navigate to="/admin/login" replace />;
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-border-hairline px-5">
          <Link to="/admin" className="inline-flex items-center gap-2.5">
            <HidigLogo variant="emblem" size="xs" />
            <div className="flex flex-col">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-text-primary">
                HIDIG
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-silver">
                ADMIN PORTAL
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden rounded-[4px] p-1.5 text-text-muted hover:text-text-primary cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Admin Navigation" className="space-y-0.5 p-3">
          {adminNavItems
            .filter((item) => item.allowedRoles.includes(data.role))
            .map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileSidebarOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-[4px] px-3 py-2 text-sm transition-colors',
                    isActive
                      ? 'bg-surface-elevated text-text-primary border border-border-strong'
                      : 'text-text-muted hover:bg-surface/60 hover:text-silver-light border border-transparent',
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-border-hairline p-4 space-y-3">
        <div className="rounded-[4px] border border-border-hairline bg-bg-primary/60 p-3">
          <p className="text-xs font-medium text-text-primary truncate">{data.fullName}</p>
          <p className="mt-0.5 text-[11px] text-text-muted truncate">{data.email}</p>
          <span className="mt-2 inline-block rounded-[2px] border border-border-strong bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-silver-light">
            {data.role}
          </span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-[4px] border border-border-hairline bg-bg-primary px-3 py-2 text-xs font-medium text-silver-light transition-colors hover:border-border-strong hover:text-text-primary cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-bg-primary text-text-primary">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-border-hairline bg-bg-secondary">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 w-68 max-w-[85vw] border-r border-border-hairline bg-bg-secondary h-full overflow-y-auto">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border-hairline bg-bg-primary/95 px-4 sm:px-6 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden rounded-[4px] border border-border-hairline p-2 text-text-primary cursor-pointer"
              aria-label="Open admin menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
              HIDIG Control Plane
            </span>
          </div>

          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-border-hairline px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-silver-light hover:border-border-strong hover:text-text-primary"
          >
            <span>Public Site</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

