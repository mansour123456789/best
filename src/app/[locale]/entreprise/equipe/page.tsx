import type { Metadata } from 'next';
import { ArrowRight, Users } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { TEAM_DEPARTMENTS } from '@/data/company';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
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
    fr: 'Notre équipe pluridisciplinaire — BEST Conseils',
    en: 'Our engineering team — BEST Conseils',
    ar: 'فريقنا الهندسي — BEST Conseils',
  };
  const descriptions = {
    fr: 'Ingénieurs conseils, chefs de mission, spécialistes transport, ouvrages d’art, hydraulique, environnement et contrôle de travaux.',
    en: 'Principal engineers, team leaders, transport, bridge, hydraulic, environmental, and construction supervision specialists.',
    ar: 'مهندسون مستشارون، رؤساء مهام، وخبراء في النقل والجسور والهيدروليك والبيئة ومراقبة الأشغال.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/entreprise/equipe',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Capital humain',
      title: 'Notre équipe pluridisciplinaire',
      subtitle:
        'Un panel d’experts dans tous les domaines des infrastructures, appuyé par une organisation rigoureuse par pôles techniques.',
      sectionEyebrow: '01 — Organisation technique',
      sectionTitle: 'Quatre pôles complémentaires au service de vos projets',
      joinTitle: 'Rejoindre nos équipes d’ingénierie',
      joinDesc:
        'Nous recrutons régulièrement des ingénieurs routiers, structures, hydrauliciens et chefs de mission contrôle pour la Tunisie et l’international.',
      joinCta: 'Voir nos offres d’emploi',
    },
    en: {
      eyebrow: 'Human Capital',
      title: 'Our multidisciplinary team',
      subtitle:
        'A panel of infrastructure engineering specialists organized across four complementary technical divisions.',
      sectionEyebrow: '01 — Technical Organization',
      sectionTitle: 'Four specialized divisions serving your projects',
      joinTitle: 'Join our engineering teams',
      joinDesc:
        'We regularly recruit highway, bridge, hydraulic engineers, and resident supervision team leaders in Tunisia and internationally.',
      joinCta: 'View open positions',
    },
    ar: {
      eyebrow: 'الكفاءات البشرية',
      title: 'فريقنا متعدد التخصصات',
      subtitle: 'نخبة من المهندسين والخبراء موزعين على أربعة أقطاب تقنية متكاملة.',
      sectionEyebrow: '01 — الهيكلة التقنية',
      sectionTitle: 'أربعة أقطاب هندسية متخصصة في خدمة مشاريعكم',
      joinTitle: 'انضم إلى فريقنا الهندسي',
      joinDesc:
        'نستقطب بصفة دورية مهندسي الطرقات والمنشآت الفنية والهيدروليك ورؤساء مهام المراقبة في تونس والخارج.',
      joinCta: 'استعراض عروض الشغل',
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.company, path: '/entreprise' },
          { name: copy.title, path: '/entreprise/equipe' },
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
          { label: dict.nav.company, href: '/entreprise' },
          { label: copy.title },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader eyebrow={copy.sectionEyebrow} title={copy.sectionTitle} />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {TEAM_DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                className="rounded-brand border border-line bg-white p-6 shadow-sm transition-shadow hover:shadow-brand"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-brand bg-brand-blue-soft text-brand-blue">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-red-cta">
                      {dept.leadRole[loc]}
                    </p>
                    <h3 className="font-heading text-lg font-extrabold text-brand-navy">
                      {dept.title[loc]}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{dept.bio[loc]}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {dept.specialties[loc].map((sp) => (
                    <Badge key={sp}>{sp}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-brand border border-line bg-bg-alt p-8 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <h3 className="font-heading text-xl font-extrabold text-brand-navy">
                {copy.joinTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.joinDesc}</p>
            </div>
            <ButtonLink href={localePath(loc, '/carrieres')} variant="primary">
              <span>{copy.joinCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
