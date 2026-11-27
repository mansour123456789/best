import type { Metadata } from 'next';
import { CheckCircle2, MapPin } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PROJECTS } from '@/data/projects';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { CtaBanner } from '@/components/layout/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'BEST Conseils Guinée (Conakry) — Filiale Afrique de l’Ouest',
    en: 'BEST Conseils Guinea (Conakry) — West Africa Subsidiary',
    ar: 'فرع BEST Conseils غينيا (كوناكري) — غرب إفريقيا',
  };
  const descriptions = {
    fr: 'Inaugurée en octobre 2011 à Conakry, la filiale BEST Conseils Guinée pilote les études et suivis de travaux en Afrique de l’Ouest.',
    en: 'Inaugurated in October 2011 in Conakry, BEST Conseils Guinea delivers infrastructure design and supervision across West Africa.',
    ar: 'تأسس فرع غينيا كوناكري في أكتوبر 2011 لإنجاز الدراسات ومتابعة الأشغال في غرب إفريقيا.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/entreprise/guinee',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function GuineaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const guineaProjects = PROJECTS.filter((p) => p.countryCode === 'GN' || p.countryCode === 'INT');

  const copy = {
    fr: {
      eyebrow: 'Filiale internationale · Depuis octobre 2011',
      title: 'BEST Conseils Guinée',
      subtitle:
        'Notre ancrage permanent à Conakry au service des infrastructures routières, urbaines et hydrauliques en Afrique de l’Ouest.',
      secEyebrow: '01 — Développement international',
      secTitle: 'Une présence opérationnelle depuis plus de 15 ans en Guinée',
      body: 'Inaugurée en octobre 2011, BEST Conseils Guinée traduit la volonté du cabinet d’accompagner au plus près les maîtres d’ouvrage publics et les bailleurs de fonds en Afrique de l’Ouest. Nos équipes sur place interviennent en études de faisabilité, conception technique, EIES et contrôle de travaux routiers.',
      bullets: [
        'Proximité terrain avec les administrations guinéennes et sous-régionales',
        'Suivi permanent de chantiers routiers et ouvrages de drainage en climat tropical',
        'Transfert de compétences continu auprès des ingénieurs nationaux',
        'Coordination fluide avec les équipes d’études du siège à Tunis-Ariana',
      ],
      projEyebrow: '02 — Projets en Guinée & Afrique de l’Ouest',
      projTitle: 'Références sélectionnées',
    },
    en: {
      eyebrow: 'International Subsidiary · Since October 2011',
      title: 'BEST Conseils Guinea',
      subtitle:
        'Our permanent Conakry hub supporting road, urban, and hydraulic infrastructure across West Africa.',
      secEyebrow: '01 — Regional Presence',
      secTitle: 'Over 15 years of continuous operations in Guinea',
      body: 'Inaugurated in October 2011, BEST Conseils Guinée anchors our commitment to public authorities and international lenders across West Africa, delivering feasibility studies, detailed designs, ESIAs, and resident construction supervision.',
      bullets: [
        'Close coordination with Guinean and regional West African authorities',
        'Resident supervision of highways and drainage structures in tropical conditions',
        'On-the-job knowledge transfer with local engineering teams',
        'Seamless engineering backing from our Tunis-Ariana headquarters',
      ],
      projEyebrow: '02 — Projects in Guinea & West Africa',
      projTitle: 'Selected assignments',
    },
    ar: {
      eyebrow: 'الفرع الدولي · منذ أكتوبر 2011',
      title: 'فرع BEST Conseils غينيا',
      subtitle: 'حضور دائم في كوناكري لخدمة مشاريع الطرقات والتهيئة والمياه في غرب إفريقيا.',
      secEyebrow: '01 — الانتشار الإقليمي',
      secTitle: 'أكثر من 15 سنة من العمل الميداني المتواصل في غينيا',
      body: 'يعكس افتتاح فرع BEST Conseils غينيا في أكتوبر 2011 التزام المكتب بمواكبة أصحاب المشاريع والممولين الدوليين في غرب إفريقيا في دراسات الجدوى، التصميم، الأثر البيئي ومراقبة الأشغال.',
      bullets: [
        'تنسيق ميداني مباشر مع الإدارات الغينية والإقليمية',
        'مراقبة دائمة لأوراش الطرقات ومنشآت التصريف المائي',
        'نقل الخبرات وتكوين الكفاءات الوطنية',
        'تكامل تقني مستمر مع المقر الرئيسي بأريانة تونس',
      ],
      projEyebrow: '02 — مشاريع غينيا وغرب إفريقيا',
      projTitle: 'مراجع مختارة',
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.company, path: '/entreprise' },
          { name: copy.title, path: '/entreprise/guinee' },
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
          { label: dict.nav.company, href: '/entreprise' },
          { label: copy.title },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-container gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader eyebrow={copy.secEyebrow} title={copy.secTitle} />
            <p className="mt-5 text-base leading-relaxed text-ink">{copy.body}</p>
            <ul className="mt-6 space-y-3 text-sm text-ink">
              {copy.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-cta" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="blueprint rounded-brand bg-brand-navy p-7 text-white shadow-brand">
              <div className="flex items-center gap-3">
                <MapPin className="h-6 w-6 text-brand-red-light" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-red-light">
                    Conakry
                  </p>
                  <h3 className="font-heading text-xl font-extrabold">BEST Conseils Guinée</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                {dict.footer.guineaLabel}
              </p>
              <div className="mt-6 border-t border-white/15 pt-4 text-xs text-slate-300">
                <p>Email : bestconseils@bestconseils.tn</p>
                <p className="mt-1">Tél (Coordination Siège) : +216 70 732 651</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-alt py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader eyebrow={copy.projEyebrow} title={copy.projTitle} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guineaProjects.map((p) => (
              <ProjectCard
                key={p.slug}
                project={p}
                locale={loc}
                ctaLabel={dict.common.viewDetails}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
