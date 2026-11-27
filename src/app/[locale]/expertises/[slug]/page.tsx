import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CheckCircle2, FileCheck2, Wrench } from 'lucide-react';
import type { Locale } from '@/types';
import { LOCALES, isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { EXPERTISES, getExpertiseBySlug } from '@/data/expertises';
import { PROJECTS } from '@/data/projects';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Accordion } from '@/components/ui/Accordion';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { CtaBanner } from '@/components/layout/CtaBanner';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    EXPERTISES.map((exp) => ({ locale, slug: exp.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const exp = getExpertiseBySlug(slug);
  if (!exp) {
    return { title: 'Expertise | BEST Conseils' };
  }
  return buildPageMetadata({
    locale: loc,
    path: `/expertises/${exp.slug}`,
    title: `${exp.title[loc]} — BEST Conseils`,
    description: exp.shortDesc[loc],
    keywords: exp.keywords[loc],
  });
}

export default async function ExpertiseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const exp = getExpertiseBySlug(slug);
  if (!exp) notFound();

  const dict = getDictionary(loc);

  const relatedProjects = PROJECTS.filter(
    (p) => p.expertiseSlug === exp.slug || p.family === exp.family
  ).slice(0, 3);

  const labels = {
    fr: {
      doEyebrow: '01 — Ce que nous faisons',
      doTitle: 'Prestations et champ d’intervention',
      delivEyebrow: '02 — Nos livrables',
      delivTitle: 'Documents techniques et dossiers remis',
      methEyebrow: '03 — Notre méthode',
      methTitle: 'Déroulement type d’une mission',
      toolsEyebrow: '04 — Outils et logiciels',
      toolsTitle: 'Modélisation et calcul dédiés',
      projEyebrow: '05 — Projets associés',
      projTitle: 'Références dans ce domaine',
      faqEyebrow: '06 — Questions fréquentes',
      faqTitle: 'Précisions techniques',
      talkCta: 'Solliciter notre pôle technique',
    },
    en: {
      doEyebrow: '01 — Scope of Services',
      doTitle: 'What we engineer and deliver',
      delivEyebrow: '02 — Key Deliverables',
      delivTitle: 'Technical reports & drawing packages',
      methEyebrow: '03 — Methodology',
      methTitle: 'Standard assignment workflow',
      toolsEyebrow: '04 — Engineering Software',
      toolsTitle: 'Dedicated modeling & calculation tools',
      projEyebrow: '05 — Related Projects',
      projTitle: 'Selected case studies',
      faqEyebrow: '06 — FAQ',
      faqTitle: 'Technical questions',
      talkCta: 'Contact our engineering division',
    },
    ar: {
      doEyebrow: '01 — نطاق التدخل',
      doTitle: 'ما ننجزه في هذا التخصص',
      delivEyebrow: '02 — المخرجات التقنية',
      delivTitle: 'الوثائق والملفات المسلمة',
      methEyebrow: '03 — المنهجية',
      methTitle: 'مراحل سير المهمة الهندسية',
      toolsEyebrow: '04 — البرمجيات والأدوات',
      toolsTitle: 'منظومات النمذجة والحساب المعتمدة',
      projEyebrow: '05 — مشاريع ذات صلة',
      projTitle: 'نماذج من إنجازاتنا',
      faqEyebrow: '06 — أسئلة شائعة',
      faqTitle: 'توضيحات تقنية',
      talkCta: 'التواصل مع القطب التقني',
    },
  }[loc];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: exp.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question[loc],
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer[loc],
      },
    })),
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.expertise, path: '/expertises' },
          { name: exp.title[loc], path: `/expertises/${exp.slug}` },
        ])}
      />
      <JsonLd data={faqSchema} />

      <PageBanner
        locale={loc}
        eyebrow={dict.nav.expertise}
        title={exp.title[loc]}
        subtitle={exp.tagline[loc]}
        image={exp.image}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.expertise, href: '/expertises' },
          { label: exp.title[loc] },
        ]}
      />

      {/* 01 — Intro & Ce que nous faisons */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-container gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader eyebrow={labels.doEyebrow} title={labels.doTitle} />
            <p className="mt-5 text-base leading-relaxed text-ink">{exp.intro[loc]}</p>
            <ul className="mt-6 space-y-3">
              {exp.activities[loc].map((act) => (
                <li key={act} className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-red-cta" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-brand border border-line bg-bg-alt p-6">
              <div className="flex items-center gap-2.5 text-brand-navy">
                <FileCheck2 className="h-5 w-5 text-brand-blue" />
                <h3 className="font-heading text-lg font-extrabold">{labels.delivTitle}</h3>
              </div>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-red-cta">
                {labels.delivEyebrow}
              </p>
              <ul className="mt-5 space-y-3 text-sm text-ink">
                {exp.deliverables[loc].map((del) => (
                  <li key={del} className="flex items-start gap-2.5 rounded border border-line bg-white p-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-blue" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <ButtonLink
                  href={localePath(loc, '/contact/demande-d-offre')}
                  variant="primary"
                  className="w-full"
                >
                  {labels.talkCta}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Méthode & 04 — Outils */}
      <section className="bg-bg-alt py-16">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader eyebrow={labels.methEyebrow} title={labels.methTitle} />
          <div className="mt-8 grid gap-5 md:grid-cols-4">
            {exp.methodSteps[loc].map((step, idx) => (
              <div key={step} className="rounded-brand border border-line bg-white p-5">
                <span className="font-mono text-sm font-bold text-brand-red-cta">
                  0{idx + 1}
                </span>
                <p className="mt-2.5 text-sm font-semibold leading-relaxed text-brand-navy">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-brand border border-line bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-red-cta">
                  {labels.toolsEyebrow}
                </p>
                <h3 className="mt-1 font-heading text-lg font-extrabold text-brand-navy">
                  {labels.toolsTitle}
                </h3>
              </div>
              <Wrench className="h-5 w-5 text-brand-blue" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {exp.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-brand bg-brand-blue-soft px-3.5 py-2 font-mono text-xs font-semibold text-brand-blue"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Projets associés */}
      {relatedProjects.length > 0 ? (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-container px-4 sm:px-6">
            <SectionHeader eyebrow={labels.projEyebrow} title={labels.projTitle} />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedProjects.map((proj) => (
                <ProjectCard
                  key={proj.slug}
                  project={proj}
                  locale={loc}
                  ctaLabel={dict.common.viewDetails}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 06 — FAQ */}
      <section className="bg-bg-alt py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeader eyebrow={labels.faqEyebrow} title={labels.faqTitle} />
          <div className="mt-8">
            <Accordion
              items={exp.faqs.map((f) => ({
                question: f.question[loc],
                answer: f.answer[loc],
              }))}
            />
          </div>
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
