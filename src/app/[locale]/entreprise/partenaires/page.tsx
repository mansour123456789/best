import type { Metadata } from 'next';
import { Globe2 } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { WorldPresenceMap } from '@/components/sections/WorldPresenceMap';
import { CtaBanner } from '@/components/layout/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Réseau de partenaires sur 3 continents — BEST Conseils',
    en: 'Partner network across 3 continents — BEST Conseils',
    ar: 'شبكة الشركاء عبر 3 قارات — BEST Conseils',
  };
  const descriptions = {
    fr: 'BEST Conseils collabore avec un réseau pluridisciplinaire de partenaires techniques en Afrique, Europe et Asie pour les projets complexes.',
    en: 'BEST Conseils collaborates with multidisciplinary technical partners across Africa, Europe, and Asia for complex infrastructure.',
    ar: 'يتعاون مكتب BEST Conseils مع شبكة شركاء متعددي التخصصات في إفريقيا وأوروبا وآسيا لإنجاز المشاريع الكبرى.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/entreprise/partenaires',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Coopération technique',
      title: 'Réseau de partenaires sur 3 continents',
      subtitle:
        'Des alliances pluridisciplinaires en Afrique, Europe et Asie pour mobiliser les compétences les plus pointues sur chaque appel d’offres.',
      secEyebrow: '01 — Synergies internationales',
      secTitle: 'Groupements et expertise combinée',
      regions: [
        {
          title: 'Afrique (Maghreb & Afrique de l’Ouest)',
          desc: 'Ancrage local en Tunisie et en Guinée Conakry, connaissance fine des administrations, contextes géotechniques et procédures des bailleurs régionaux.',
        },
        {
          title: 'Europe',
          desc: 'Partenariats avec des bureaux d’ingénierie spécialisés sur les grands ouvrages d’art, le ferroviaire, l’aéroportuaire et les standards Eurocodes.',
        },
        {
          title: 'Asie',
          desc: 'Coopération technique sur les grandes infrastructures portuaires, hydrauliques et projets industriels à haute technicité.',
        },
      ],
    },
    en: {
      eyebrow: 'Technical Alliances',
      title: 'Partner network across 3 continents',
      subtitle:
        'Multidisciplinary partnerships across Africa, Europe, and Asia to mobilize top-tier specialists for complex tenders.',
      secEyebrow: '01 — Global Synergies',
      secTitle: 'Joint ventures & combined expertise',
      regions: [
        {
          title: 'Africa (North & West Africa)',
          desc: 'Direct operational presence in Tunisia and Guinea Conakry with deep knowledge of public agencies, terrain, and regional donor procedures.',
        },
        {
          title: 'Europe',
          desc: 'Alliances with specialist consultancies in major bridges, urban rail, aviation, and Eurocode standards.',
        },
        {
          title: 'Asia',
          desc: 'Technical cooperation on major maritime ports, hydraulic structures, and large-scale industrial infrastructure.',
        },
      ],
    },
    ar: {
      eyebrow: 'التعاون التقني',
      title: 'شبكة شركاء عبر 3 قارات',
      subtitle: 'تحالفات هندسية في إفريقيا وأوروبا وآسيا لتعبئة أدق الكفاءات في المشاريع الكبرى.',
      secEyebrow: '01 — التكامل الدولي',
      secTitle: 'التجمعات الهندسية وتبادل الخبرات',
      regions: [
        {
          title: 'إفريقيا (المغرب العربي وغرب إفريقيا)',
          desc: 'حضور ميداني في تونس وغينيا كوناكري ومعرفة معمقة بالإدارات والخصوصيات المحلية وإجراءات المانحين.',
        },
        {
          title: 'أوروبا',
          desc: 'شراكات مع مكاتب دراسات متخصصة في الجسور الكبرى، السكك الحديدية، المطارات والمعايير الأوروبية.',
        },
        {
          title: 'آسيا',
          desc: 'تعاون تقني في مشاريع الموانئ الكبرى والمنشآت المائية والبنية التحتية الصناعية.',
        },
      ],
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.company, path: '/entreprise' },
          { name: copy.title, path: '/entreprise/partenaires' },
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
        <div className="mx-auto grid max-w-container items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <SectionHeader eyebrow={copy.secEyebrow} title={copy.secTitle} />
            {copy.regions.map((r) => (
              <div key={r.title} className="rounded-brand border border-line bg-bg-alt p-5">
                <div className="flex items-center gap-2.5">
                  <Globe2 className="h-5 w-5 text-brand-red-cta" />
                  <h3 className="font-heading text-base font-extrabold text-brand-navy">
                    {r.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.desc}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-6">
            <WorldPresenceMap locale={loc} />
          </div>
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
