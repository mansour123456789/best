import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { EXPERTISE_FAMILIES, getExpertisesByFamily } from '@/data/expertises';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ExpertiseIcon } from '@/components/ui/ExpertiseIcon';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { CtaBanner } from '@/components/layout/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Expertises en ingénierie — BEST Conseils',
    en: 'Engineering expertise — BEST Conseils',
    ar: 'مجالات الخبرة الهندسية — BEST Conseils',
  };
  const descriptions = {
    fr: '16 domaines d’expertise : routes, autoroutes, ouvrages d’art, aéroports, ports, rail, hydraulique, environnement, VRD, structures et suivi de chantier.',
    en: '16 engineering disciplines: highways, bridges, airports, ports, rail, hydraulics, environment, urban utilities, buildings, and site supervision.',
    ar: '16 تخصصاً هندسياً: الطرقات، الجسور، المطارات، الموانئ، السكك الحديدية، المياه، البيئة، التهيئة، المباني ومراقبة الأشغال.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/expertises',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function ExpertisesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Nos domaines d’intervention',
      title: 'Expertises techniques',
      subtitle:
        'De l’étude de faisabilité à la réception des travaux, BEST Conseils couvre l’ensemble des métiers des infrastructures, de l’eau, du bâtiment et de la maîtrise d’œuvre.',
      introBtn: 'Demander une offre',
      lifecycleEyebrow: 'Cycle de vie du projet',
      lifecycleTitle: 'Une intervention continue de la conception à l’exploitation',
    },
    en: {
      eyebrow: 'Areas of Intervention',
      title: 'Engineering expertise',
      subtitle:
        'From feasibility studies to final works handover, BEST Conseils covers transport infrastructure, water, urban utilities, structures, and supervision.',
      introBtn: 'Request a proposal',
      lifecycleEyebrow: 'Project Lifecycle',
      lifecycleTitle: 'Integrated engineering from concept to handover',
    },
    ar: {
      eyebrow: 'مجالات التدخل',
      title: 'الخبرات التقنية',
      subtitle:
        'من دراسات الجدوى إلى استلام الأشغال، يغطي مكتب BEST Conseils كافة مجالات البنية التحتية والمياه والتهيئة ومراقبة الأوراش.',
      introBtn: 'اطلب عرضاً',
      lifecycleEyebrow: 'دورة حياة المشروع',
      lifecycleTitle: 'مواكبة مستمرة من التصميم إلى الاستغلال',
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.expertise, path: '/expertises' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        image="/images/visuals/bridges-viaduct.jpg"
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: copy.title },
        ]}
      />

      <section className="border-b border-line bg-white py-10">
        <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap gap-2">
            {EXPERTISE_FAMILIES.map((fam) => (
              <a
                key={fam.id}
                href={`#${fam.id}`}
                className="rounded-brand border border-line bg-bg-alt px-3.5 py-2 text-xs font-bold text-brand-navy transition-colors hover:border-brand-blue hover:bg-brand-blue-soft"
              >
                {fam.title[loc]}
              </a>
            ))}
          </div>
          <ButtonLink href={localePath(loc, '/contact/demande-d-offre')} variant="primary" size="sm">
            {copy.introBtn}
          </ButtonLink>
        </div>
      </section>

      {EXPERTISE_FAMILIES.map((fam, fIdx) => {
        const items = getExpertisesByFamily(fam.id);
        return (
          <section
            key={fam.id}
            id={fam.id}
            className={fIdx % 2 === 0 ? 'bg-bg-alt py-16' : 'bg-white py-16'}
          >
            <div className="mx-auto max-w-container px-4 sm:px-6">
              <SectionHeader
                eyebrow={`0${fIdx + 1}`}
                title={fam.title[loc]}
                subtitle={fam.description[loc]}
              />

              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map((exp) => (
                  <Link
                    key={exp.slug}
                    href={localePath(loc, `/expertises/${exp.slug}`)}
                    className="group relative flex flex-col overflow-hidden rounded-brand border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-brand"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[3px] origin-start scale-x-0 bg-brand-red transition-transform duration-200 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                    <div className="flex h-11 w-11 items-center justify-center rounded-brand bg-brand-blue-soft text-brand-blue group-hover:bg-brand-blue group-hover:text-white">
                      <ExpertiseIcon name={exp.iconName} />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-extrabold text-brand-navy group-hover:text-brand-blue">
                      {exp.title[loc]}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {exp.shortDesc[loc]}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-red-cta">
                      <span>{dict.home.learnMore}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="blueprint bg-brand-navy py-16 text-white">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader
            eyebrow={copy.lifecycleEyebrow}
            title={copy.lifecycleTitle}
            dark
          />
          <div className="mt-10 grid gap-5 md:grid-cols-5">
            {dict.home.methodSteps.map((st) => (
              <div key={st.step} className="rounded-brand border border-white/15 bg-white/5 p-5">
                <span className="font-mono text-sm font-bold text-brand-red-light">{st.step}</span>
                <h3 className="mt-2 font-heading text-base font-bold text-white">{st.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
