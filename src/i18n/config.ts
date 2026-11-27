import type { Locale } from '@/types';

export type { Locale };
export const LOCALES: readonly Locale[] = ['fr', 'en', 'ar'] as const;
export const DEFAULT_LOCALE: Locale = 'fr';

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

/**
 * Construit un chemin localisé propre :
 * - FR (langue par défaut) : sans préfixe (`/projets`, `/`)
 * - EN : `/en/projets`, `/en`
 * - AR : `/ar/projets`, `/ar`
 */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) {
    return clean;
  }
  return clean === '/' ? `/${locale}` : `/${locale}${clean}`;
}

/**
 * Extrait le chemin canonique sans préfixe de locale pour permettre
 * le changement de langue tout en restant sur la page courante.
 */
export function stripLocalePrefix(pathname: string): string {
  for (const loc of LOCALES) {
    if (pathname === `/${loc}`) return '/';
    if (pathname.startsWith(`/${loc}/`)) {
      return pathname.slice(loc.length + 1);
    }
  }
  return pathname || '/';
}
