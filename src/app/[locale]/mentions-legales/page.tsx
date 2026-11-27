import type { Metadata } from 'next';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { COMPANY_INFO } from '@/data/company';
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
    path: '/mentions-legales',
    title: 'Mentions légales — BEST Conseils',
    description: "Informations légales et éditoriales du site de BEST Conseils (Bureau d'Études et de Suivi des Travaux).",
  });
}

export default async function LegalNoticePage({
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
          { name: dict.footer.legal, path: '/mentions-legales' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow="Informations légales"
        title={dict.footer.legal}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.footer.legal },
        ]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-ink sm:px-6 sm:text-base">
          <div>
            <h2 className="font-heading text-xl font-extrabold text-brand-navy">
              1. Éditeur du site
            </h2>
            <p className="mt-2">
              <strong>{COMPANY_INFO.legalName}</strong>
              <br />
              Siège social : {COMPANY_INFO.headquarters.addressLine1},{' '}
              {COMPANY_INFO.headquarters.addressLine2}
              <br />
              Téléphone : {COMPANY_INFO.contact.phoneDisplay} · Email : {COMPANY_INFO.contact.email}
              <br />
              Année de création : {COMPANY_INFO.foundedYear} · Filiale internationale :{' '}
              {COMPANY_INFO.guineaOffice.name} (Conakry).
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-extrabold text-brand-navy">
              2. Propriété intellectuelle
            </h2>
            <p className="mt-2">
              L’ensemble des contenus présents sur ce site (textes, marques, logos, visuels et éléments graphiques) est la propriété exclusive de BEST Conseils ou fait l’objet d’autorisations d’utilisation. Les logos des maîtres d’ouvrage et bailleurs de fonds demeurent la propriété de leurs institutions respectives.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-extrabold text-brand-navy">
              3. Responsabilité & exactitude des informations
            </h2>
            <p className="mt-2">
              BEST Conseils veille à l’exactitude et à la mise à jour régulière des informations publiées. Les fiches projets et données techniques présentées ont une valeur informative générale et ne constituent pas un engagement contractuel.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
