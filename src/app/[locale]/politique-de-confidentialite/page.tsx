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
    path: '/politique-de-confidentialite',
    title: 'Politique de confidentialité & Cookies — BEST Conseils',
    description: 'Protection des données personnelles, formulaires de contact et gestion des cookies sur le site de BEST Conseils.',
  });
}

export default async function PrivacyPage({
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
          { name: dict.footer.privacy, path: '/politique-de-confidentialite' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow="Protection des données"
        title={dict.footer.privacy}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.footer.privacy },
        ]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-ink sm:px-6 sm:text-base">
          <div>
            <h2 className="font-heading text-xl font-extrabold text-brand-navy">
              1. Collecte et finalité des données
            </h2>
            <p className="mt-2">
              Les informations recueillies via nos formulaires (contact, demande d’offre ou candidature) sont traitées exclusivement par BEST Conseils pour répondre à votre demande professionnelle, préparer une offre technique ou étudier votre candidature. Elles ne sont ni cédées ni vendues à des tiers.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-extrabold text-brand-navy">
              2. Durée de conservation & droits
            </h2>
            <p className="mt-2">
              Vos données sont conservées uniquement pendant la durée nécessaire au traitement de l’échange commercial ou du recrutement. Vous pouvez demander l’accès, la rectification ou la suppression de vos données à tout moment en écrivant à{' '}
              <a href={`mailto:${COMPANY_INFO.contact.email}`} className="font-semibold text-brand-blue underline">
                {COMPANY_INFO.contact.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-extrabold text-brand-navy">
              3. Politique de cookies
            </h2>
            <p className="mt-2">
              Ce site limite l’usage des traceurs aux cookies techniques nécessaires au bon fonctionnement de la navigation et au mémorisation de votre choix de confidentialité. Aucun cookie publicitaire tiers n’est déposé.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
