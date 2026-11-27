import type { ReactNode } from 'react';

export function Badge({
  children,
  variant = 'soft',
  className = '',
}: {
  children: ReactNode;
  variant?: 'soft' | 'navy' | 'red';
  className?: string;
}) {
  const styles =
    variant === 'navy'
      ? 'bg-brand-navy text-white'
      : variant === 'red'
        ? 'bg-brand-red-cta text-white'
        : 'bg-brand-blue-soft text-brand-blue';

  return (
    <span
      className={`inline-flex items-center rounded px-2.5 py-1 text-xs font-semibold ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
