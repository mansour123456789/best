import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { DEFAULT_LOCALE, LOCALES } from '@/i18n/config';

const PUBLIC_FILE_REGEX = /\.(.*)$/;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/images') ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt' ||
    pathname === '/manifest.webmanifest' ||
    pathname === '/icon.svg' ||
    pathname === '/opengraph-image' ||
    PUBLIC_FILE_REGEX.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Éviter le duplicate content : /fr et /fr/... redirigent en 301 vers /
  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    const targetPath = pathname.slice(DEFAULT_LOCALE.length + 1) || '/';
    const url = request.nextUrl.clone();
    url.pathname = targetPath;
    return NextResponse.redirect(url, 301);
  }

  const hasNonDefaultLocale = LOCALES.some(
    (loc) => loc !== DEFAULT_LOCALE && (pathname === `/${loc}` || pathname.startsWith(`/${loc}/`))
  );

  if (hasNonDefaultLocale) {
    return NextResponse.next();
  }

  // Réécriture interne transparente vers /fr/... tout en gardant l'URL racine propre
  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = pathname === '/' ? `/${DEFAULT_LOCALE}` : `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.rewrite(rewriteUrl);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api|images|sitemap\\.xml|robots\\.txt|icon\\.svg|opengraph-image).*)'],
};
