import type { Metadata } from 'next';
import { Cpu } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { ENGINEERING_TOOLS } from '@/data/company';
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
    fr: 'Moyens techniques et logiciels — BEST Conseils',
    en: 'Engineering tools & software — BEST Conseils',
    ar: 'الوسائل التقنية والبرمجيات — BEST Conseils',
  };
  const descriptions = {
    fr: 'Logiciels de conception 3D, calcul de structures, modélisation hydraulique, SIG et moyens logistiques de BEST Conseils.',
    en: '3D highway design, structural finite-element analysis, hydraulic modeling, GIS, and field supervision equipment.',
    ar: 'برمجيات التصميم ثلاثي الأبعاد، حساب الهياكل، النمذجة الهيدروليكية، نظم المعلومات الجغرافية والوسائل اللوجستية.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/entreprise/moyens-et-outils',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function ToolsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Performance technique',
      title: 'Moyens et outils informatiques',
      subtitle:
        'Un matériel performant, des moyens logistiques efficaces et des logiciels dédiés pour modéliser et calculer avec précision.',
      secEyebrow: '01 — Plateformes logicielles',
      secTitle: 'Outils de conception, de calcul et de pilotage',
    },
    en: {
      eyebrow: 'Technical Capacity',
      title: 'Engineering tools & resources',
      subtitle:
        'Dedicated CAD, structural analysis, hydraulic modeling, and scheduling platforms backed by mobile field logistics.',
      secEyebrow: '01 — Software Platforms',
      secTitle: 'Design, calculation, and project control tools',
    },
    ar: {
      eyebrow: 'القدرات التقنية',
      title: 'الوسائل والبرمجيات الهندسية',
      subtitle: 'تجهيزات متطورة ومنظومات رقمية مخصصة للنمذجة والحساب الدقيق ومتابعة الأوراش.',
      secEyebrow: '01 — البرمجيات المعتمدة',
      secTitle: 'أدوات التصميم، الحساب الإنشائي والقيادة',
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.company, path: '/entreprise' },
          { name: copy.title, path: '/entreprise/moyens-et-outils' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        image="/images/visuals/industrial-structures.jpg"
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.company, href: '/entreprise' },
          { label: copy.title },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader eyebrow={copy.secEyebrow} title={copy.secTitle} />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ENGINEERING_TOOLS.map((group) => (
              <div key={group.category.fr} className="rounded-brand border border-line bg-bg-alt p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-brand bg-brand-blue text-white">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-extrabold text-brand-navy">
                    {group.category[loc]}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-brand border border-line bg-white px-3.5 py-2 font-mono text-xs font-semibold text-brand-navy"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
