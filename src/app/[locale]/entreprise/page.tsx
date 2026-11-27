import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { COMPANY_SUBMENU } from '@/data/navigation';
import { KEY_FIGURES } from '@/data/company';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { CtaBanner } from '@/components/layout/CtaBanner';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Entreprise — BEST Conseils depuis 2006',
    en: 'Company — BEST Conseils since 2006',
    ar: 'الشركة — BEST Conseils منذ 2006',
  };
  const descriptions = {
    fr: "Découvrez l'histoire, les équipes, la démarche qualité, les moyens techniques et l'implantation internationale de BEST Conseils.",
    en: 'Explore BEST Conseils history, engineering teams, quality assurance, software resources, and international footprint.',
    ar: 'اكتشف مسيرة مكتب BEST Conseils، الفريق الهندسي، منهجية الجودة، الوسائل التقنية والانتشار الدولي.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/entreprise',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function CompanyHubPage({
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
          { name: dict.nav.company, path: '/entreprise' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow={dict.brand.since}
        title={dict.nav.company}
        subtitle={dict.brand.tagline}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.company },
        ]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COMPANY_SUBMENU.map((item, idx) => (
              <Link
                key={item.href}
                href={localePath(loc, item.href)}
                className="group flex flex-col justify-between rounded-brand border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-brand"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-brand-red-cta">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-2 font-heading text-xl font-extrabold text-brand-navy group-hover:text-brand-blue">
                    {item.label[loc]}
                  </h2>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue">
                  <span>{dict.home.learnMore}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="blueprint bg-brand-navy py-14 text-white">
        <div className="mx-auto grid max-w-container gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {KEY_FIGURES.map((fig) => (
            <div key={fig.id} className="rounded-brand border border-white/15 bg-white/5 p-5">
              <div className="text-3xl font-extrabold">
                <AnimatedCounter value={fig.value} suffix={fig.suffix} />
              </div>
              <p className="mt-2 font-heading text-sm font-bold">{fig.label[loc]}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
