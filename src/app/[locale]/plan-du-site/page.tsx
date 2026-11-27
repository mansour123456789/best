import type { Metadata } from 'next';
import Link from 'next/link';
import type { Locale } from '@/types';
import { isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { COMPANY_SUBMENU } from '@/data/navigation';
import { EXPERTISES } from '@/data/expertises';
import { PROJECTS } from '@/data/projects';
import { ARTICLES } from '@/data/articles';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  return buildPageMetadata({
    locale: loc,
    path: '/plan-du-site',
    title: 'Plan du site — BEST Conseils',
    description: 'Accès complet à toutes les pages, expertises, projets et informations institutionnelles de BEST Conseils.',
  });
}

export default async function SitemapHtmlPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.footer.sitemap, path: '/plan-du-site' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow="Navigation"
        title={dict.footer.sitemap}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.footer.sitemap },
        ]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-container gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="border-b border-line pb-2 font-heading text-base font-extrabold text-brand-navy">
              {dict.nav.company}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href={localePath(loc, '/')} className="text-brand-blue hover:underline">
                  {dict.nav.home}
                </Link>
              </li>
              {COMPANY_SUBMENU.map((sub) => (
                <li key={sub.href}>
                  <Link href={localePath(loc, sub.href)} className="text-ink hover:text-brand-blue hover:underline">
                    {sub.label[loc]}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={localePath(loc, '/carrieres')} className="text-ink hover:text-brand-blue hover:underline">
                  {dict.nav.careers}
                </Link>
              </li>
              <li>
                <Link href={localePath(loc, '/contact')} className="text-ink hover:text-brand-blue hover:underline">
                  {dict.nav.contact}
                </Link>
              </li>
              <li>
                <Link href={localePath(loc, '/contact/demande-d-offre')} className="text-brand-red-cta hover:underline">
                  {dict.nav.requestProposal}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="border-b border-line pb-2 font-heading text-base font-extrabold text-brand-navy">
              {dict.nav.expertise}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {EXPERTISES.map((exp) => (
                <li key={exp.slug}>
                  <Link
                    href={localePath(loc, `/expertises/${exp.slug}`)}
                    className="text-ink hover:text-brand-blue hover:underline"
                  >
                    {exp.title[loc]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="border-b border-line pb-2 font-heading text-base font-extrabold text-brand-navy">
              {dict.nav.projects}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {PROJECTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={localePath(loc, `/projets/${p.slug}`)}
                    className="text-ink hover:text-brand-blue hover:underline"
                  >
                    {p.title[loc]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="border-b border-line pb-2 font-heading text-base font-extrabold text-brand-navy">
              {dict.nav.insights} &amp; Légal
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {ARTICLES.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={localePath(loc, `/actualites/${a.slug}`)}
                    className="text-ink hover:text-brand-blue hover:underline"
                  >
                    {a.title[loc]}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link href={localePath(loc, '/mentions-legales')} className="text-muted hover:text-brand-blue hover:underline">
                  {dict.footer.legal}
                </Link>
              </li>
              <li>
                <Link href={localePath(loc, '/politique-de-confidentialite')} className="text-muted hover:text-brand-blue hover:underline">
                  {dict.footer.privacy}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
