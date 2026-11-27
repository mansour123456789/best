import type { Metadata } from 'next';
import Image from 'next/image';
import { CheckCircle2, Globe2, Building2 } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { COMPANY_TIMELINE, KEY_FIGURES } from '@/data/company';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { CtaBanner } from '@/components/layout/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Qui sommes-nous — BEST Conseils depuis 2006',
    en: 'Who we are — BEST Conseils since 2006',
    ar: 'من نحن — BEST Conseils منذ 2006',
  };
  const descriptions = {
    fr: "Créé en 2006 en Tunisie avec une filiale en Guinée depuis 2011, BEST Conseils est un bureau d'études en ingénierie des infrastructures de transport, eau et VRD.",
    en: 'Founded in 2006 in Tunisia with a Guinea subsidiary since 2011, BEST Conseils is a multidisciplinary infrastructure engineering consultancy.',
    ar: 'تأسس مكتب BEST Conseils سنة 2006 في تونس وله فرع في غينيا منذ 2011، ويقدم دراسات هندسية متكاملة للبنية التحتية.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/entreprise/qui-sommes-nous',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Présentation institutionnelle',
      title: 'Qui sommes-nous ?',
      subtitle:
        "Une institution au service de l'ingénierie et du développement des infrastructures depuis 2006.",
      introEyebrow: '01 — Notre vocation',
      introTitle: 'Près de 20 ans d’ingénierie en Tunisie et à l’international',
      p1: "Le Bureau d'Études et de Suivi des Travaux (BEST Conseils) est un cabinet d'ingénierie fondé en 2006 à Ariana (Tunisie) pour répondre à la demande croissante en matière de développement des infrastructures tant en Tunisie qu'à l'étranger.",
      p2: "Nous intervenons principalement dans les domaines des infrastructures de transport (terrestre, aérien et maritime), de l'eau, de l'aménagement urbain et rural, des voiries et réseaux divers (VRD), de l'environnement et des études économiques.",
      p3: "Dans une démarche de développement et d'ouverture sur les marchés internationaux, une filiale a été inaugurée en Guinée Conakry en octobre 2011 : BEST Conseils Guinée.",
      clientsTitle: 'Nos clients en Tunisie',
      clientsList: [
        'Les administrations et ministères techniques',
        'Les organismes et entreprises publics',
        'Les collectivités locales et municipalités',
        'Les sociétés privées et promoteurs industriels',
      ],
      intlTitle: 'Nos clients à l’international',
      intlList: [
        'Les gouvernements nationaux et agences d’exécution',
        'Les institutions internationales d’aide au développement',
        'Les consortiums et groupements d’ingénierie sur 3 continents',
      ],
      timelineEyebrow: '02 — Parcours',
      timelineTitle: 'Les grandes étapes de notre développement',
    },
    en: {
      eyebrow: 'Corporate Profile',
      title: 'Who we are',
      subtitle: 'An engineering consultancy serving infrastructure development since 2006.',
      introEyebrow: '01 — Our Mission',
      introTitle: 'Nearly 20 years of engineering across Tunisia and international markets',
      p1: 'The Bureau of Studies and Follow-up of Works (BEST Conseils) is an engineering consultancy founded in 2006 in Ariana (Tunisia) to meet growing infrastructure development demand domestically and abroad.',
      p2: 'We operate across transport infrastructure (road, air, rail, and maritime), water resources, urban and rural development, VRD utilities, environmental assessments, and economic studies.',
      p3: 'As part of our international growth strategy, a dedicated subsidiary was inaugurated in Conakry in October 2011: BEST Conseils Guinée.',
      clientsTitle: 'Clients in Tunisia',
      clientsList: [
        'National ministries and technical authorities',
        'Public infrastructure agencies and state-owned enterprises',
        'Local governments and municipalities',
        'Private corporations and industrial investors',
      ],
      intlTitle: 'International clients',
      intlList: [
        'National governments and public executing agencies',
        'International development banks and multilateral lenders',
        'Engineering consortia across Africa, Europe, and Asia',
      ],
      timelineEyebrow: '02 — Milestones',
      timelineTitle: 'Key stages of our growth',
    },
    ar: {
      eyebrow: 'التعريف بالمكتب',
      title: 'من نحن؟',
      subtitle: 'مؤسسة هندسية في خدمة تطوير البنية التحتية منذ سنة 2006.',
      introEyebrow: '01 — رسالتنا',
      introTitle: 'قرابة 20 سنة من الخبرة الهندسية في تونس والخارج',
      p1: 'تأسس مكتب الدراسات ومتابعة الأشغال (BEST Conseils) سنة 2006 بأريانة (تونس) للاستجابة للطلب المتزايد على مشاريع البنية التحتية في تونس والخارج.',
      p2: 'نتدخل أساساً في مجالات البنية التحتية للنقل (البري والجوي والبحري والحديدي)، المياه، التهيئة الحضرية والريفية، الشبكات المختلفة، البيئة والدراسات الاقتصادية.',
      p3: 'وضمن استراتيجية الانفتاح على الأسواق الدولية، تم افتتاح فرعنا الدولي في غينيا كوناكري في أكتوبر 2011 تحت اسم BEST Conseils غينيا.',
      clientsTitle: 'حرفاؤنا في تونس',
      clientsList: [
        'الإدارات والوزارات التقنية',
        'المؤسسات والمنشآت العمومية',
        'الجماعات المحلية والبلديات',
        'الشركات الخاصة والمستثمرون الصناعيون',
      ],
      intlTitle: 'حرفاؤنا على المستوى الدولي',
      intlList: [
        'الحكومات الوطنية والوكالات التنفيذية',
        'المؤسسات المالية الدولية وهيئات التنمية',
        'تحالفات مكاتب الدراسات عبر 3 قارات',
      ],
      timelineEyebrow: '02 — المسيرة',
      timelineTitle: 'المحطات الرئيسية لنمو المكتب',
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.company, path: '/entreprise' },
          { name: copy.title, path: '/entreprise/qui-sommes-nous' },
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
        <div className="mx-auto grid max-w-container items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader eyebrow={copy.introEyebrow} title={copy.introTitle} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink">
              <p>{copy.p1}</p>
              <p>{copy.p2}</p>
              <p className="rounded-brand border-s-4 border-brand-red bg-bg-alt p-4 font-medium text-brand-navy">
                {copy.p3}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-brand shadow-brand">
              <Image
                src="/images/visuals/site-supervision.jpg"
                alt={copy.title}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-container gap-6 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-brand border border-line bg-bg-alt p-6">
            <div className="flex items-center gap-3">
              <Building2 className="h-6 w-6 text-brand-blue" />
              <h3 className="font-heading text-xl font-extrabold text-brand-navy">
                {copy.clientsTitle}
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink">
              {copy.clientsList.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-cta" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-brand border border-line bg-bg-alt p-6">
            <div className="flex items-center gap-3">
              <Globe2 className="h-6 w-6 text-brand-blue" />
              <h3 className="font-heading text-xl font-extrabold text-brand-navy">
                {copy.intlTitle}
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink">
              {copy.intlList.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-slant blueprint bg-brand-navy text-white">
        <div className="mx-auto grid max-w-container gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {KEY_FIGURES.map((fig) => (
            <div key={fig.id} className="rounded-brand border border-white/15 bg-white/5 p-6">
              <div className="text-4xl font-extrabold">
                <AnimatedCounter value={fig.value} suffix={fig.suffix} />
              </div>
              <p className="mt-2 font-heading text-base font-bold">{fig.label[loc]}</p>
              <p className="mt-1 text-xs text-slate-300">{fig.sublabel[loc]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader eyebrow={copy.timelineEyebrow} title={copy.timelineTitle} />
          <div className="mt-10 grid gap-6 md:grid-cols-5">
            {COMPANY_TIMELINE.map((ev) => (
              <div key={ev.year} className="rounded-brand border border-line bg-bg-alt p-5">
                <span className="font-mono text-sm font-bold text-brand-red-cta">{ev.year}</span>
                <h3 className="mt-2 font-heading text-base font-extrabold text-brand-navy">
                  {ev.title[loc]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{ev.description[loc]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
