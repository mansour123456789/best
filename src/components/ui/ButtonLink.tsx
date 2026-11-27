import Link from 'next/link';
import type { ReactNode } from 'react';

interface ButtonLinkProps {
  href: string;
  variant?: 'primary' | 'secondary' | 'outline-white' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonLinkProps['variant']>, string> = {
  primary:
    'bg-brand-red-cta text-white hover:bg-brand-red-hover shadow-sm',
  secondary:
    'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white',
  'outline-white':
    'border-2 border-white/85 text-white hover:bg-white hover:text-brand-navy',
  ghost:
    'text-brand-blue hover:text-brand-red-cta hover:bg-brand-blue-soft',
};

const SIZE_CLASSES: Record<NonNullable<ButtonLinkProps['size']>, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-12 px-6 text-base',
};

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-brand font-semibold transition-colors duration-150 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
