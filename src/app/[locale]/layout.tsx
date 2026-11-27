import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import localFont from 'next/font/local';
import { LOCALES, getDirection, isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { COMPANY_INFO } from '@/data/company';
import { buildOrganizationJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileStickyBar } from '@/components/layout/MobileStickyBar';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { BackToTop } from '@/components/layout/BackToTop';

const manrope = localFont({
  src: '../fonts/manrope-latin.woff2',
  weight: '600 800',
  variable: '--font-manrope',
  display: 'swap',
});

const inter = localFont({
  src: '../fonts/inter-latin.woff2',
  weight: '400 700',
  variable: '--font-inter',
  display: 'swap',
});

const mono = localFont({
  src: '../fonts/jetbrains-mono-latin.woff2',
  weight: '500 700',
  variable: '--font-mono',
  display: 'swap',
});

const arabic = localFont({
  src: [
    { path: '../fonts/ibm-plex-sans-arabic-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-arabic-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-arabic-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.siteUrl),
  title: {
    default: "BEST Conseils — Bureau d'Études et de Suivi des Travaux",
    template: '%s | BEST Conseils',
  },
  description:
    "Bureau d'études et de suivi des travaux en Tunisie et à l'international (Guinée) : routes, autoroutes, ouvrages d'art, aéroports, ports, rail, hydraulique et VRD.",
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${manrope.variable} ${inter.variable} ${mono.variable} ${arabic.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white font-body text-ink antialiased">
        <JsonLd data={buildOrganizationJsonLd()} />
        <Navbar locale={locale} dict={dict} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
        <MobileStickyBar locale={locale} dict={dict} />
        <CookieBanner locale={locale} dict={dict} />
        <BackToTop label={dict.common.backToTop} />
      </body>
    </html>
  );
}
