'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Locale } from '@/types';
import { localePath } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';

const STORAGE_KEY = 'best_conseils_cookie_consent';

export function CookieBanner({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const choose = (choice: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookies"
      className="no-print fixed bottom-16 start-4 end-4 z-30 mx-auto max-w-3xl rounded-brand border border-line bg-white p-4 shadow-brand-lg lg:bottom-5"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-ink sm:text-sm">
          {dict.cookies.message}{' '}
          <Link
            href={localePath(locale, '/politique-de-confidentialite')}
            className="font-semibold text-brand-blue underline"
          >
            {dict.cookies.learnMore}
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => choose('declined')}
            className="h-9 rounded-brand border border-line px-3.5 text-xs font-semibold text-muted hover:bg-bg-alt"
          >
            {dict.cookies.decline}
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="h-9 rounded-brand bg-brand-navy px-4 text-xs font-semibold text-white hover:bg-brand-blue"
          >
            {dict.cookies.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
