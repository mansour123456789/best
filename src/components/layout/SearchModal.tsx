'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import type { Locale } from '@/types';
import { localePath } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { EXPERTISES } from '@/data/expertises';
import { PROJECTS } from '@/data/projects';
import { ARTICLES } from '@/data/articles';
import { COMPANY_SUBMENU } from '@/data/navigation';

interface SearchResult {
  category: string;
  title: string;
  subtitle: string;
  href: string;
}

export function SearchModal({
  open,
  onClose,
  locale,
  dict,
}: {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  dict: Dictionary;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(t);
    }
    setQuery('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const list: SearchResult[] = [];

    for (const exp of EXPERTISES) {
      const title = exp.title[locale];
      const desc = exp.shortDesc[locale];
      if (!q || title.toLowerCase().includes(q) || desc.toLowerCase().includes(q)) {
        list.push({
          category: dict.nav.expertise,
          title,
          subtitle: desc,
          href: localePath(locale, `/expertises/${exp.slug}`),
        });
      }
    }

    for (const proj of PROJECTS) {
      const title = proj.title[locale];
      const summary = proj.summary[locale];
      if (
        !q ||
        title.toLowerCase().includes(q) ||
        summary.toLowerCase().includes(q) ||
        proj.client.toLowerCase().includes(q) ||
        proj.donor.toLowerCase().includes(q)
      ) {
        list.push({
          category: dict.nav.projects,
          title,
          subtitle: `${proj.clientShort} · ${proj.country[locale]}`,
          href: localePath(locale, `/projets/${proj.slug}`),
        });
      }
    }

    for (const item of COMPANY_SUBMENU) {
      const label = item.label[locale];
      if (!q || label.toLowerCase().includes(q)) {
        list.push({
          category: dict.nav.company,
          title: label,
          subtitle: dict.brand.name,
          href: localePath(locale, item.href),
        });
      }
    }

    for (const art of ARTICLES) {
      const title = art.title[locale];
      if (!q || title.toLowerCase().includes(q)) {
        list.push({
          category: dict.nav.insights,
          title,
          subtitle: art.category[locale],
          href: localePath(locale, `/actualites/${art.slug}`),
        });
      }
    }

    return q ? list.slice(0, 10) : list.slice(0, 6);
  }, [query, locale, dict]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-brand-navy/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={dict.nav.searchLabel}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-brand bg-white shadow-brand-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.nav.searchPlaceholder}
            className="w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.nav.menuClose}
            className="flex h-9 w-9 items-center justify-center rounded-brand text-muted hover:bg-bg-alt hover:text-brand-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">{dict.nav.searchEmpty}</p>
          ) : (
            <ul className="divide-y divide-line">
              {results.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between gap-4 rounded-brand px-3 py-3 transition-colors hover:bg-brand-blue-soft/60"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red-cta">
                        {item.category}
                      </span>
                      <p className="truncate font-heading text-sm font-bold text-brand-navy sm:text-base">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-muted">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand-blue rtl:rotate-180" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
