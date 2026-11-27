import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { ProposalForm } from '@/components/forms/ProposalForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Demander une offre technique et financière — BEST Conseils',
    en: 'Request a technical & commercial proposal — BEST Conseils',
    ar: 'طلب عرض فني ومالي — BEST Conseils',
  };
  const descriptions = {
    fr: 'Transmettez votre besoin d’étude (APS/APD/DCE), de contrôle de chantier ou d’assistance technique pour recevoir une proposition structurée.',
    en: 'Submit your engineering study, construction supervision, or technical assistance requirements to receive a tailored proposal.',
    ar: 'أرسلوا معطيات مشروعكم للدراسة أو مراقبة الأشغال للحصول على عرض فني ومالي من مكتبنا.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/contact/demande-d-offre',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function ProposalRequestPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Appels d’offres & Consultations B2B',
      title: 'Demander une offre',
      subtitle:
        'Précisez votre secteur, le pays du projet et le type de mission souhaité. Nos chefs de pôle vous répondent sous 48 heures ouvrées.',
      guaranteesTitle: 'Notre engagement sur votre consultation',
      guarantees: [
        'Analyse rapide par l’ingénieur chef de pôle concerné',
        'Confidentialité stricte des données techniques et budgétaires',
        'Mobilisation possible en groupement Tunisie / Guinée / Europe / Asie',
        'Références détaillées et CV d’experts fournis sur demande',
      ],
    },
    en: {
      eyebrow: 'B2B Tenders & Consultations',
      title: 'Request a proposal',
      subtitle:
        'Specify your discipline, project country, and assignment scope. Our division leads respond within 48 business hours.',
      guaranteesTitle: 'Our commitment to your tender',
      guarantees: [
        'Direct review by the relevant discipline lead engineer',
        'Strict confidentiality of technical and budgetary documents',
        'Joint-venture capacity across Tunisia, Guinea, Europe, and Asia',
        'Verified project sheets and expert CVs provided on request',
      ],
    },
    ar: {
      eyebrow: 'طلبات العروض والاستشارات',
      title: 'طلب عرض فني ومالي',
      subtitle:
        'حددوا مجال الخبرة وبلد المشروع وطبيعة المهمة ليتواصل معكم رؤساء الأقطاب التقنية خلال 48 ساعة عمل.',
      guaranteesTitle: 'التزاماتنا تجاه استشارتكم',
      guarantees: [
        'دراسة سريعة من طرف رئيس القطب الهندسي المختص',
        'سرية تامة للمعطيات التقنية والمالية',
        'إمكانية الشراكة والتحالف عبر تونس، غينيا، أوروبا وآسيا',
        'توفير بطاقات المراجع والسير الذاتية للخبراء عند الطلب',
      ],
    },
  }[loc];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.contact, path: '/contact' },
          { name: copy.title, path: '/contact/demande-d-offre' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.contact, href: '/contact' },
          { label: copy.title },
        ]}
      />

      <section className="bg-bg-alt py-14 sm:py-20">
        <div className="mx-auto grid max-w-container gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ProposalForm locale={loc} dict={dict} />
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-brand border border-line bg-brand-navy p-6 text-white shadow-brand">
              <h2 className="font-heading text-lg font-extrabold">{copy.guaranteesTitle}</h2>
              <ul className="mt-5 space-y-3.5 text-sm text-slate-200">
                {copy.guarantees.map((g) => (
                  <li key={g} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
