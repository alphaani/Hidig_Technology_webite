import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'ghost' | 'ink';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonStylingProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-text-primary text-bg-primary border border-text-primary hover:bg-silver-light hover:border-silver-light active:translate-y-[0.5px] shadow-[0_1px_0_rgba(248,250,252,0.2)]',
  secondary:
    'bg-transparent text-text-primary border border-border-strong hover:border-silver-light hover:bg-surface/60 active:translate-y-[0.5px]',
  subtle:
    'bg-surface text-silver-light border border-border-hairline hover:bg-surface-elevated hover:border-border-strong hover:text-text-primary',
  ghost:
    'bg-transparent text-silver-light border border-transparent hover:text-text-primary hover:bg-surface/40',
  ink:
    'bg-light-ink text-white border border-light-ink hover:bg-surface hover:border-surface active:translate-y-[0.5px]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs tracking-wide gap-1.5 rounded-[4px]',
  md: 'h-11 px-5 text-sm tracking-[0.01em] gap-2 rounded-[4px]',
  lg: 'h-12 px-6.5 text-sm md:text-[15px] tracking-[0.01em] gap-2.5 rounded-[4px]',
};

const baseClasses =
  'inline-flex items-center justify-center font-medium transition-all duration-200 ease-out cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-silver-light focus-visible:outline-offset-3';

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    BaseButtonStylingProps {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      leftIcon,
      rightIcon,
      isLoading = false,
      fullWidth = false,
      disabled,
      className,
      children,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className,
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && (
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            {rightIcon}
          </span>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';

export interface LinkButtonProps
  extends Omit<LinkProps, 'className'>,
    BaseButtonStylingProps {
  className?: string;
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        'group',
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {rightIcon}
        </span>
      )}
    </Link>
  );
}

export interface ExternalLinkButtonProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    BaseButtonStylingProps {}

export function ExternalLinkButton({
  variant = 'secondary',
  size = 'md',
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  children,
  ...props
}: ExternalLinkButtonProps) {
  return (
    <a
      className={cn(
        'group',
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {rightIcon}
        </span>
      )}
    </a>
  );
}

