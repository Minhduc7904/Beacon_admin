import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { LoadingIndicator } from '@/shared/components/LoadingIndicator';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  fullWidth?: boolean;
  isLoading?: boolean;
  loadingLabel?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-stone-950 text-white hover:bg-stone-800 focus-visible:ring-stone-300 disabled:bg-stone-400',
  secondary:
    'border border-stone-200 bg-white text-stone-950 hover:bg-stone-50 focus-visible:ring-stone-200 disabled:bg-stone-100 disabled:text-stone-400',
  danger: 'bg-red-700 text-white hover:bg-red-800 focus-visible:ring-red-200 disabled:bg-red-300',
};

export function Button({
  children,
  className,
  disabled,
  fullWidth = false,
  isLoading = false,
  leftIcon,
  loadingLabel = 'Đang xử lý',
  rightIcon,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      className={[
        'inline-flex h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold',
        'cursor-pointer transition duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4',
        'disabled:cursor-not-allowed',
        fullWidth ? 'w-full' : '',
        variantClasses[variant],
        className ?? '',
      ].join(' ')}
      disabled={isDisabled}
      type={type}
      {...props}
    >
      {isLoading ? (
        <LoadingIndicator label={loadingLabel} />
      ) : (
        <>
          {leftIcon}
          {children}
          {rightIcon}
        </>
      )}
    </button>
  );
}
