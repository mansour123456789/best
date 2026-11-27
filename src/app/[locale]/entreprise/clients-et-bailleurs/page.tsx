import type { Metadata } from 'next';
import Image from 'next/image';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { CLIENTS, DONORS } from '@/data/clients';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CtaBanner } from '@/components/layout/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Clients et bailleurs de fonds — BEST Conseils',
    en: 'Clients and funding institutions — BEST Conseils',
    ar: 'الحرفاء والممولون الدوليون — BEST Conseils',
  };
  const descriptions = {
    fr: 'Administrations publiques tunisiennes, agences d’infrastructures et bailleurs internationaux (BEI, BAD, KfW, AFD, BOAD, BADEA, FADES, PIF).',
    en: 'Tunisian public authorities, infrastructure agencies, and international lenders (EIB, AfDB, KfW, AFD, BOAD, BADEA, AFESD, PIF).',
    ar: 'الإدارات والمؤسسات العمومية التونسية وهيئات التمويل الدولية الشريكة.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/entreprise/clients-et-bailleurs',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function ClientsAndDonorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Références institutionnelles',
      title: 'Clients et bailleurs de fonds',
      subtitle:
        'Ils nous ont fait confiance pour la conception et le suivi d’infrastructures structurantes.',
    },
    en: {
      eyebrow: 'Institutional Trust',
      title: 'Clients & international lenders',
      subtitle:
        'Public authorities, agencies, and multilateral banks we work with across Tunisia and Africa.',
    },
    ar: {
      eyebrow: 'الثقة المؤسساتية',
      title: 'الحرفاء والممولون الدوليون',
      subtitle: 'مؤسسات عمومية وهيئات تمويل دولية واكبت مشاريعنا في تونس وإفريقيا.',
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.company, path: '/entreprise' },
          { name: copy.title, path: '/entreprise/clients-et-bailleurs' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.company, href: '/entreprise' },
          { label: copy.title },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader
            eyebrow="01"
            title={dict.home.clientsGroupLabel}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENTS.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-brand border border-line bg-white p-5 shadow-sm"
              >
                <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded border border-line/70 bg-white p-2">
                  <Image
                    src={item.logo}
                    alt={item.alt[loc]}
                    width={100}
                    height={64}
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-brand-navy">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{item.sector[loc]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-alt py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader
            eyebrow="02"
            title={dict.home.donorsGroupLabel}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DONORS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-brand border border-line bg-white p-5 shadow-sm"
              >
                <div className="flex h-20 items-center justify-center rounded border border-line/60 bg-white p-2">
                  <Image
                    src={item.logo}
                    alt={item.alt[loc]}
                    width={140}
                    height={64}
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-heading text-sm font-extrabold text-brand-navy">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{item.sector[loc]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
