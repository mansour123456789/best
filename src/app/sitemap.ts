import type { MetadataRoute } from 'next';
import { COMPANY_INFO } from '@/data/company';
import { EXPERTISES } from '@/data/expertises';
import { PROJECTS } from '@/data/projects';
import { ARTICLES } from '@/data/articles';
import { LOCALES, localePath } from '@/i18n/config';

const STATIC_PATHS = [
  '/',
  '/entreprise',
  '/entreprise/qui-sommes-nous',
  '/entreprise/equipe',
  '/entreprise/qualite',
  '/entreprise/moyens-et-outils',
  '/entreprise/partenaires',
  '/entreprise/clients-et-bailleurs',
  '/entreprise/guinee',
  '/expertises',
  '/projets',
  '/actualites',
  '/carrieres',
  '/contact',
  '/contact/demande-d-offre',
  '/mentions-legales',
  '/politique-de-confidentialite',
  '/plan-du-site',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY_INFO.siteUrl.replace(/\/$/, '');
  const now = new Date();

  const allPaths = [
    ...STATIC_PATHS,
    ...EXPERTISES.map((e) => `/expertises/${e.slug}`),
    ...PROJECTS.map((p) => `/projets/${p.slug}`),
    ...ARTICLES.map((a) => `/actualites/${a.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const path of allPaths) {
    const languages: Record<string, string> = {};
    for (const loc of LOCALES) {
      languages[loc] = `${baseUrl}${localePath(loc, path)}`;
    }

    for (const loc of LOCALES) {
      entries.push({
        url: `${baseUrl}${localePath(loc, path)}`,
        lastModified: now,
        changeFrequency: path === '/' ? 'weekly' : 'monthly',
        priority:
          path === '/'
            ? 1.0
            : path.startsWith('/expertises') || path.startsWith('/projets')
              ? 0.85
              : 0.7,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
