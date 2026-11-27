import type { Metadata } from 'next';
import type { Locale } from '@/types';
import { COMPANY_INFO } from '@/data/company';
import { LOCALES, localePath } from '@/i18n/config';

interface BuildMetadataInput {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  keywords?: string[];
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = '/opengraph-image',
  type = 'website',
  publishedTime,
  keywords,
}: BuildMetadataInput): Metadata {
  const baseUrl = COMPANY_INFO.siteUrl.replace(/\/$/, '');
  const canonicalPath = localePath(locale, path);
  const canonicalUrl = `${baseUrl}${canonicalPath}`;

  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[loc] = `${baseUrl}${localePath(loc, path)}`;
  }
  languages['x-default'] = `${baseUrl}${localePath('fr', path)}`;

  const ogLocale =
    locale === 'fr' ? 'fr_TN' : locale === 'ar' ? 'ar_TN' : 'en_US';

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'BEST Conseils',
      locale: ogLocale,
      type,
      publishedTime,
      images: [
        {
          url: image.startsWith('http') ? image : `${baseUrl}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.startsWith('http') ? image : `${baseUrl}${image}`],
    },
  };
}

export function buildOrganizationJsonLd() {
  const baseUrl = COMPANY_INFO.siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${baseUrl}/#organization`,
    name: 'BEST Conseils',
    legalName: COMPANY_INFO.legalName,
    url: baseUrl,
    logo: `${baseUrl}/images/brand/logo-best-conseils.png`,
    foundingDate: '2006',
    telephone: '+21670732651',
    email: COMPANY_INFO.contact.email,
    sameAs: [COMPANY_INFO.contact.linkedin],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${COMPANY_INFO.headquarters.addressLine1}, ${COMPANY_INFO.headquarters.addressLine2}`,
      addressLocality: 'Ariana',
      postalCode: '2027',
      addressCountry: 'TN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COMPANY_INFO.headquarters.coordinates.lat,
      longitude: COMPANY_INFO.headquarters.coordinates.lng,
    },
    areaServed: ['TN', 'GN', 'Africa', 'Europe', 'Asia'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:30',
        closes: '17:30',
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  locale: Locale,
  items: Array<{ name: string; path: string }>
) {
  const baseUrl = COMPANY_INFO.siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${localePath(locale, item.path)}`,
    })),
  };
}
