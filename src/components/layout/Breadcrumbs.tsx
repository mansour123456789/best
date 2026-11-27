import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { Locale } from '@/types';
import { localePath } from '@/i18n/config';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  locale,
  items,
  dark = false,
}: {
  locale: Locale;
  items: BreadcrumbItem[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs font-medium sm:text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRight
                  className={`h-3.5 w-3.5 rtl:rotate-180 ${
                    dark ? 'text-white/50' : 'text-muted'
                  }`}
                  aria-hidden="true"
                />
              ) : null}
              {item.href && !isLast ? (
                <Link
                  href={localePath(locale, item.href)}
                  className={`transition-colors ${
                    dark
                      ? 'text-slate-200 hover:text-white'
                      : 'text-muted hover:text-brand-blue'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={dark ? 'font-semibold text-white' : 'font-semibold text-brand-navy'}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
