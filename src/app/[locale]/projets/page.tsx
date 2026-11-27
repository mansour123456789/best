import type { Metadata } from 'next';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PROJECTS } from '@/data/projects';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';
import { CtaBanner } from '@/components/layout/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Projets & Réalisations — BEST Conseils',
    en: 'Projects & Case Studies — BEST Conseils',
    ar: 'المشاريع والإنجازات — BEST Conseils',
  };
  const descriptions = {
    fr: 'Portfolio de projets en Tunisie et en Guinée : autoroutes, ponts, chemins de fer, ports, aéroports, hydraulique, VRD et suivi de chantier.',
    en: 'Engineering project portfolio across Tunisia and Guinea: motorways, bridges, railways, ports, airports, water, VRD, and supervision.',
    ar: 'سجل مشاريعنا في تونس وغينيا: الطرقات السيارة، الجسور، السكك الحديدية، الموانئ، المطارات، المياه ومراقبة الأشغال.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/projets',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Portfolio d’ingénierie',
      title: 'Nos projets & références',
      subtitle:
        'Explorez nos études et missions de suivi des travaux réalisées en Tunisie et à l’international avec nos partenaires publics et bailleurs de fonds.',
    },
    en: {
      eyebrow: 'Engineering Portfolio',
      title: 'Projects & case studies',
      subtitle:
        'Explore our design and construction supervision assignments delivered in Tunisia and internationally with public agencies and lenders.',
    },
    ar: {
      eyebrow: 'سجل المشاريع',
      title: 'مشاريعنا ومراجعنا الهندسية',
      subtitle:
        'استعرض الدراسات ومهام مراقبة الأشغال المنجزة في تونس والخارج لفائدة المؤسسات العمومية وهيئات التمويل الدولية.',
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.projects, path: '/projets' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        image="/images/visuals/roads-highways.jpg"
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.projects },
        ]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <ProjectsExplorer projects={PROJECTS} locale={loc} dict={dict} />
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
