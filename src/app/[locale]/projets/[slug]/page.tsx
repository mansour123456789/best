import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Locale } from '@/types';
import { LOCALES, isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PROJECTS, getProjectBySlug } from '@/data/projects';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { CtaBanner } from '@/components/layout/CtaBanner';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PROJECTS.map((proj) => ({ locale, slug: proj.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Projet | BEST Conseils' };

  return buildPageMetadata({
    locale: loc,
    path: `/projets/${project.slug}`,
    title: `${project.title[loc]} — BEST Conseils`,
    description: project.summary[loc],
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const dict = getDictionary(loc);
  const similar = PROJECTS.filter(
    (p) => p.slug !== project.slug && (p.family === project.family || p.countryCode === project.countryCode)
  ).slice(0, 3);

  const labels = {
    fr: {
      idTitle: "Fiche d'identité du projet",
      client: "Maître d'ouvrage",
      donor: 'Bailleur de fonds',
      region: 'Localisation',
      period: 'Période',
      mission: 'Mission',
      scale: 'Envergure',
      context: 'Contexte & objectifs',
      challenges: 'Contraintes & enjeux techniques',
      intervention: 'Intervention de BEST Conseils',
      results: 'Résultats & impact',
      similarEyebrow: 'Projets similaires',
      similarTitle: 'Autres références associées',
    },
    en: {
      idTitle: 'Project Identity Sheet',
      client: 'Client / Authority',
      donor: 'Funding Partner',
      region: 'Location',
      period: 'Period',
      mission: 'Scope',
      scale: 'Scale',
      context: 'Context & Objectives',
      challenges: 'Technical Challenges',
      intervention: 'BEST Conseils Intervention',
      results: 'Outcomes & Impact',
      similarEyebrow: 'Related Work',
      similarTitle: 'Similar projects',
    },
    ar: {
      idTitle: 'البطاقة التعريفية للمشروع',
      client: 'صاحب المشروع',
      donor: 'الجهة الممولة',
      region: 'الموقع',
      period: 'الفترة',
      mission: 'طبيعة المهمة',
      scale: 'الحجم',
      context: 'السياق والأهداف',
      challenges: 'التحديات التقنية',
      intervention: 'تدخل مكتب BEST Conseils',
      results: 'النتائج والأثر',
      similarEyebrow: 'مشاريع مماثلة',
      similarTitle: 'مراجع أخرى ذات صلة',
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.projects, path: '/projets' },
          { name: project.title[loc], path: `/projets/${project.slug}` },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow={project.missionLabel[loc]}
        title={project.title[loc]}
        subtitle={project.summary[loc]}
        image={project.image}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.projects, href: '/projets' },
          { label: project.title[loc] },
        ]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="mb-8 flex items-center justify-between">
            <Link
              href={localePath(loc, '/projets')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-red-cta"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              <span>{dict.common.backToList}</span>
            </Link>
            <Link
              href={localePath(loc, `/expertises/${project.expertiseSlug}`)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red-cta hover:underline"
            >
              <span>{dict.nav.expertise}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Colonne principale */}
            <div className="space-y-8 lg:col-span-8">
              <div className="relative aspect-[16/9] overflow-hidden rounded-brand shadow-brand">
                <Image
                  src={project.image}
                  alt={project.title[loc]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              {/* Chiffres clés du projet */}
              <div className="grid gap-4 sm:grid-cols-3">
                {project.metrics.map((m) => (
                  <div key={m.label.fr} className="rounded-brand border border-line bg-bg-alt p-5">
                    <p className="font-mono text-2xl font-extrabold text-brand-red-cta">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-navy">
                      {m.label[loc]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Récit structuré Contexte -> Enjeux -> Intervention -> Résultats */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-brand border border-line bg-white p-6">
                  <h2 className="font-heading text-lg font-extrabold text-brand-navy">
                    {labels.context}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink">{project.context[loc]}</p>
                </div>
                <div className="rounded-brand border border-line bg-white p-6">
                  <h2 className="font-heading text-lg font-extrabold text-brand-navy">
                    {labels.challenges}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink">{project.challenges[loc]}</p>
                </div>
                <div className="rounded-brand border border-line bg-brand-blue-soft/45 p-6">
                  <h2 className="font-heading text-lg font-extrabold text-brand-navy">
                    {labels.intervention}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink">{project.intervention[loc]}</p>
                </div>
                <div className="rounded-brand border border-line bg-bg-alt p-6">
                  <h2 className="font-heading text-lg font-extrabold text-brand-navy">
                    {labels.results}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink">{project.results[loc]}</p>
                </div>
              </div>
            </div>

            {/* Fiche d'identité latérale */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-brand border border-line bg-bg-alt p-6">
                <h2 className="border-b border-line pb-3 font-heading text-lg font-extrabold text-brand-navy">
                  {labels.idTitle}
                </h2>
                <dl className="mt-4 divide-y divide-line text-sm">
                  {[
                    { k: labels.client, v: project.client },
                    { k: labels.donor, v: project.donor },
                    { k: labels.region, v: project.region[loc] },
                    { k: labels.period, v: project.period },
                    { k: labels.mission, v: project.missionLabel[loc] },
                    { k: labels.scale, v: project.scale },
                  ].map((row) => (
                    <div key={row.k} className="py-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-muted">
                        {row.k}
                      </dt>
                      <dd className="mt-1 font-semibold text-brand-navy">{row.v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {project.tags[loc].map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {similar.length > 0 ? (
        <section className="bg-bg-alt py-16">
          <div className="mx-auto max-w-container px-4 sm:px-6">
            <SectionHeader eyebrow={labels.similarEyebrow} title={labels.similarTitle} />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {similar.map((s) => (
                <ProjectCard
                  key={s.slug}
                  project={s}
                  locale={loc}
                  ctaLabel={dict.common.viewDetails}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
