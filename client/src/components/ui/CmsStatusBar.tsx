import { RefreshCw } from 'lucide-react';
import { cn } from '@/lib/cn';

interface CmsStatusBarProps {
  isLoading?: boolean;
  isUsingFallback?: boolean;
  onRetry?: () => void;
  label?: string;
  className?: string;
}

export function CmsStatusBar({
  isLoading,
  isUsingFallback,
  onRetry,
  label = 'Displaying reference fallback content while API server is offline.',
  className,
}: CmsStatusBarProps) {
  if (isLoading) {
    return (
      <div
        className={cn(
          'flex items-center gap-2.5 rounded-[4px] border border-border-hairline bg-bg-secondary/60 px-3.5 py-2 font-mono text-[11px] text-silver',
          className,
        )}
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-silver-light" />
        <span>Syncing content from Dayah API...</span>
      </div>
    );
  }

  if (isUsingFallback && onRetry) {
    return (
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-border-hairline bg-bg-secondary/60 px-3.5 py-2 text-xs text-text-muted',
          className,
        )}
      >
        <span className="font-mono text-[11px]">{label}</span>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-silver-light hover:text-text-primary cursor-pointer"
        >
          <RefreshCw className="h-3 w-3" />
          <span>Retry Sync</span>
        </button>
      </div>
    );
  }

  return null;
}

