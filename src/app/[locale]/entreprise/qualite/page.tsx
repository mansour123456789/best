import type { Metadata } from 'next';
import { CheckCircle2, ClipboardCheck, ShieldCheck, Scale } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CtaBanner } from '@/components/layout/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Démarche qualité, QHSE & éthique — BEST Conseils',
    en: 'Quality assurance, HSE & ethics — BEST Conseils',
    ar: 'منهجية الجودة، السلامة والأخلاقيات — BEST Conseils',
  };
  const descriptions = {
    fr: 'Contrôle qualité des études techniques, respect des délais, sécurité des chantiers (QHSE) et engagement déontologique de BEST Conseils.',
    en: 'Engineering quality control, schedule discipline, construction HSE standards, and anti-fraud ethics charter.',
    ar: 'مراقبة جودة الدراسات، احترام الآجال، شروط السلامة المهنية والبيئية وميثاق النزاهة المهنية.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/entreprise/qualite',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function QualityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Engagement opérationnel',
      title: 'Démarche qualité, QHSE & éthique',
      subtitle:
        'Un contrôle rigoureux des études et de l’exécution des travaux pour livrer des projets conformes au cahier des charges.',
      sec1Eyebrow: '01 — Assurance qualité',
      sec1Title: 'Nos procédures de contrôle sur chaque mission',
      pillars: [
        {
          title: 'Revue technique indépendante des études',
          desc: 'Chaque note de calcul, plan géométrique, métré et pièce du DCE fait l’objet d’une vérification croisée avant diffusion au maître d’ouvrage.',
          points: [
            'Contrôle des hypothèses géotechniques et hydrologiques',
            'Cohérence inter-disciplines (route, structure, réseaux, environnement)',
            'Traçabilité des indices de révision',
          ],
        },
        {
          title: 'Maîtrise des délais et jalons',
          desc: 'Planification réaliste des ressources dès le démarrage de la mission et points d’étape formalisés avec les comités de suivi.',
          points: [
            'Calendrier détaillé par livrable',
            'Anticipation des validations concessionnaires',
            'Reporting régulier d’avancement',
          ],
        },
        {
          title: 'Politique QHSE sur les chantiers',
          desc: 'Lors des missions de suivi et de contrôle, nous veillons à la sécurité des intervenants, au respect du PGES et à la qualité des matériaux.',
          points: [
            'Vérification des plans d’hygiène et de sécurité (PHS)',
            'Contrôle contradictoire des essais de laboratoire',
            'Suivi des mesures environnementales et sociales',
          ],
        },
        {
          title: 'Éthique, intégrité & lutte contre la fraude',
          desc: 'BEST Conseils applique une politique stricte d’indépendance vis-à-vis des entreprises de travaux et des fournisseurs, conforme aux attentes des bailleurs internationaux.',
          points: [
            'Absence de conflit d’intérêts sur les marchés contrôlés',
            'Confidentialité des estimations et dossiers d’appels d’offres',
            'Transparence documentaire lors des audits bailleurs',
          ],
        },
      ],
    },
    en: {
      eyebrow: 'Operational Commitment',
      title: 'Quality approach, HSE & ethics',
      subtitle:
        'Rigorous design review and field QA/QC to deliver safe infrastructure compliant with client specifications.',
      sec1Eyebrow: '01 — Quality Assurance',
      sec1Title: 'Our verification workflow across every assignment',
      pillars: [
        {
          title: 'Independent design peer review',
          desc: 'Every calculation report, geometric alignment, BOQ, and tender specification undergoes cross-checking prior to client submission.',
          points: [
            'Validation of geotechnical and hydrological baselines',
            'Cross-discipline clash checking (road, bridge, utilities, ESIA)',
            'Document revision traceability',
          ],
        },
        {
          title: 'Schedule & milestone discipline',
          desc: 'Realistic resource allocation from kick-off and structured progress checkpoints with steering committees.',
          points: [
            'Deliverable-level scheduling',
            'Early utility authority clearance tracking',
            'Transparent progress reporting',
          ],
        },
        {
          title: 'Site HSE & environmental compliance',
          desc: 'During works supervision, we enforce worker safety, ESMP compliance, and laboratory QA testing.',
          points: [
            'Site health & safety plan audits',
            'Witnessing of geotechnical and concrete lab tests',
            'Environmental and social mitigation tracking',
          ],
        },
        {
          title: 'Integrity & anti-fraud charter',
          desc: 'BEST Conseils enforces strict independence from contractors and suppliers, aligned with multilateral lender integrity rules.',
          points: [
            'Strict conflict-of-interest safeguards',
            'Confidentiality of engineer’s estimates and bids',
            'Audit-ready documentary traceability',
          ],
        },
      ],
    },
    ar: {
      eyebrow: 'الالتزام المهني',
      title: 'منهجية الجودة، السلامة والأخلاقيات',
      subtitle: 'مراقبة صارمة للدراسات وتنفيذ الأشغال لتسليم مشاريع مطابقة كلياً لكراسات الشروط.',
      sec1Eyebrow: '01 — ضمان الجودة',
      sec1Title: 'إجراءات المراقبة المعتمدة في كل مهمة هندسية',
      pillars: [
        {
          title: 'مراجعة تقنية مستقلة للدراسات',
          desc: 'تخضع كل مذكرة حساب ومخطط هندسي وجدول كميات لتدقيق متقاطع قبل التسليم لصاحب المشروع.',
          points: [
            'التثبت من الفرضيات الجيوتقنية والهيدرولوجية',
            'التناسق بين الاختصاصات (طرقات، جسور، شبكات، بيئة)',
            'تتبع نسخ المراجعة والمصادقة',
          ],
        },
        {
          title: 'التحكم في الآجال والمواعيد',
          desc: 'برمجة واقعية للموارد منذ انطلاق المهمة واجتماعات متابعة دورية مع لجان القيادة.',
          points: [
            'رزنامة مضبوطة حسب المخرجات',
            'استباق مصادقات المصالح المختصة',
            'تقارير تقدم دورية',
          ],
        },
        {
          title: 'السلامة المهنية والبيئية بالأوراش (QHSE)',
          desc: 'نحرص أثناء مراقبة الأشغال على سلامة العاملين وتطبيق المخطط البيئي وجودة المواد.',
          points: [
            'مراقبة مخططات الوقاية والسلامة بالورش',
            'متابعة التجارب المخبرية للخرسانة والتربة',
            'مراقبة الالتزامات البيئية والاجتماعية',
          ],
        },
        {
          title: 'النزاهة والشفافية ومكافحة الغش',
          desc: 'يلتزم مكتب BEST Conseils بالاستقلالية التامة عن مقاولات الأشغال والمزودين وفق متطلبات المانحين الدوليين.',
          points: [
            'منع تضارب المصالح في الصفقات المراقبة',
            'سرية التقديرات المالية وملفات طلب العروض',
            'توثيق شفاف قابل للتدقيق',
          ],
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
          { name: copy.title, path: '/entreprise/qualite' },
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
          <SectionHeader eyebrow={copy.sec1Eyebrow} title={copy.sec1Title} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {copy.pillars.map((pillar, idx) => {
              const Icon = idx === 0 ? ClipboardCheck : idx === 2 ? ShieldCheck : Scale;
              return (
                <div key={pillar.title} className="rounded-brand border border-line bg-bg-alt p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-brand bg-brand-navy text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-lg font-extrabold text-brand-navy">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink">{pillar.desc}</p>
                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-cta" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
