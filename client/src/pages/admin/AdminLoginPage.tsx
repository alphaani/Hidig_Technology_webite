import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { AlertCircle, ArrowLeft, Lock } from 'lucide-react';
import { HidigLogo } from '@/components/brand/HidigLogo';
import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import { adminInputClass } from '@/components/admin/AdminUi';
import { usePageMeta } from '@/hooks/usePageMeta';
import { adminApi } from '@/services/adminApi';

const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid admin email.'),
  password: z.string().min(6, 'Enter your password.'),
});

type LoginValues = z.infer<typeof loginSchema>;

export function AdminLoginPage() {
  const [authError, setAuthError] = useState<string | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  usePageMeta({
    title: 'Admin Sign In',
    description: 'Authenticated administrative portal for HIDIG Technologies.',
    path: '/admin/login',
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginValues) => {
    setAuthError(null);
    try {
      const res = await adminApi.login(values);
      queryClient.setQueryData(['admin', 'me'], res.data.user);
      navigate('/admin', { replace: true });
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Unable to sign in. Verify your credentials and backend server status.',
      );
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-bg-primary bg-architectural-grid px-5 py-12">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <HidigLogo variant="stacked" size="md" />
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
            Administrative Control Plane
          </p>
        </div>

        <Surface elevation="elevated" reticles padding="lg">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-medium text-silver-light">
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                placeholder="admin@hidigtech.local"
                className={adminInputClass}
                {...register('email')}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-medium text-silver-light">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••••••"
                className={adminInputClass}
                {...register('password')}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
              )}
            </div>

            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[4px] border border-red-400/30 bg-red-400/10 p-3 text-xs text-red-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isSubmitting}
              leftIcon={<Lock className="h-4 w-4" />}
            >
              Sign In to Admin Portal
            </Button>
          </form>
        </Surface>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-text-muted hover:text-silver-light"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

