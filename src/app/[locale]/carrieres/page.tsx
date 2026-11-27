import type { Metadata } from 'next';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { CAREER_OPENINGS } from '@/data/careers';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { CareerForm } from '@/components/forms/CareerForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Carrières & Recrutement — BEST Conseils',
    en: 'Careers & Opportunities — BEST Conseils',
    ar: 'الوظائف والتشغيل — BEST Conseils',
  };
  const descriptions = {
    fr: 'Rejoignez un bureau d’études d’ingénierie actif en Tunisie et en Guinée : postes ouverts et candidatures spontanées.',
    en: 'Join an infrastructure engineering consultancy operating in Tunisia and Guinea: open positions and spontaneous applications.',
    ar: 'انضم إلى مكتب الدراسات BEST Conseils في تونس وغينيا: عروض الشغل المفتوحة والترشحات التلقائية.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/carrieres',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function CareersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Rejoindre nos équipes',
      title: 'Carrières & Talents',
      subtitle:
        'Participez à des projets structurants d’infrastructures de transport, hydraulique et VRD en Tunisie et en Afrique.',
      openingsEyebrow: '01 — Opportunités',
      openingsTitle: 'Postes ouverts',
      formEyebrow: '02 — Postuler',
      formTitle: 'Candidature en ligne ou spontanée',
    },
    en: {
      eyebrow: 'Join Our Teams',
      title: 'Careers at BEST Conseils',
      subtitle:
        'Work on major transport, hydraulic, and urban infrastructure assignments across Tunisia and West Africa.',
      openingsEyebrow: '01 — Open Roles',
      openingsTitle: 'Current opportunities',
      formEyebrow: '02 — Apply',
      formTitle: 'Submit your application',
    },
    ar: {
      eyebrow: 'انضم إلينا',
      title: 'الوظائف والكفاءات الهندسية',
      subtitle: 'ساهم في إنجاز مشاريع كبرى للبنية التحتية في تونس وإفريقيا.',
      openingsEyebrow: '01 — عروض الشغل',
      openingsTitle: 'الخطط المفتوحة',
      formEyebrow: '02 — الترشح',
      formTitle: 'تقديم الترشح عبر الإنترنت',
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.careers, path: '/carrieres' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        image="/images/visuals/site-supervision.jpg"
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.careers },
        ]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader eyebrow={copy.openingsEyebrow} title={copy.openingsTitle} />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CAREER_OPENINGS.map((job) => (
              <div key={job.id} className="rounded-brand border border-line bg-bg-alt p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="navy">{job.department[loc]}</Badge>
                  <span className="font-mono text-xs font-bold text-brand-red-cta">
                    {job.experience[loc]}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-extrabold text-brand-navy">
                  {job.title[loc]}
                </h3>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-brand-blue" />
                    {job.location[loc]}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5 text-brand-blue" />
                    {job.contractType[loc]}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink">{job.summary[loc]}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-muted">
                  {job.requirements[loc].map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red-cta" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-alt py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeader eyebrow={copy.formEyebrow} title={copy.formTitle} />
          <div className="mt-8">
            <CareerForm locale={loc} dict={dict} />
          </div>
        </div>
      </section>
    </>
  );
}
