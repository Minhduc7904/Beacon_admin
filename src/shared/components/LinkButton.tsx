import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { To } from 'react-router-dom';

type LinkButtonVariant = 'primary' | 'secondary' | 'danger';

type LinkButtonProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  to: To;
  variant?: LinkButtonVariant;
};

const variantClasses: Record<LinkButtonVariant, string> = {
  primary: 'bg-stone-950 text-white hover:bg-stone-800 focus-visible:ring-stone-300',
  secondary: 'border border-stone-200 bg-white text-stone-950 hover:bg-stone-50 focus-visible:ring-stone-200',
  danger: 'bg-red-700 text-white hover:bg-red-800 focus-visible:ring-red-200',
};

export function LinkButton({
  children,
  className,
  fullWidth = false,
  leftIcon,
  rightIcon,
  to,
  variant = 'primary',
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={[
        'inline-flex h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold',
        'cursor-pointer transition duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4',
        fullWidth ? 'w-full' : '',
        variantClasses[variant],
        className ?? '',
      ].join(' ')}
      to={to}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </Link>
  );
}
