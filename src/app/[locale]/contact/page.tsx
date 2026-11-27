import type { Metadata } from 'next';
import { Clock, Globe2, Linkedin, Mail, MapPin, MessageCircle, Phone, Printer } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { COMPANY_INFO } from '@/data/company';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { ContactForm } from '@/components/forms/ContactForm';
import { ButtonLink } from '@/components/ui/ButtonLink';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Contact — BEST Conseils (Ariana, Tunisie & Guinée)',
    en: 'Contact — BEST Conseils (Ariana, Tunisia & Guinea)',
    ar: 'اتصل بنا — BEST Conseils (أريانة، تونس وغينيا)',
  };
  const descriptions = {
    fr: 'Contactez BEST Conseils à Ariana (Tunisie) ou notre filiale en Guinée : téléphone, email, WhatsApp Business, adresse et formulaire.',
    en: 'Contact BEST Conseils in Ariana (Tunisia) or our Guinea subsidiary: phone, email, WhatsApp Business, address, and contact form.',
    ar: 'تواصل مع مكتب BEST Conseils بأريانة (تونس) أو فرع غينيا: الهاتف، البريد الإلكتروني، واتساب، العنوان واستمارة الاتصال.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/contact',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      eyebrow: 'Parlons de votre projet',
      title: 'Contactez-nous',
      subtitle:
        'Nos ingénieurs vous répondent pour toute demande de renseignement, partenariat ou dossier d’appel d’offres.',
      infoTitle: 'Coordonnées — Siège Social',
      guineaTitle: 'Filiale Internationale',
      mapTitle: 'Localisation Ariana — Tunis-Carthage',
      proposalHint: 'Vous préparez un appel d’offres précis ?',
      proposalBtn: 'Remplir une demande d’offre qualifiée',
    },
    en: {
      eyebrow: 'Get in touch',
      title: 'Contact us',
      subtitle:
        'Reach our engineering team for technical inquiries, joint-venture partnerships, or tender requests.',
      infoTitle: 'Headquarters — Tunisia',
      guineaTitle: 'International Subsidiary',
      mapTitle: 'Ariana Location — Tunis-Carthage',
      proposalHint: 'Preparing a structured tender or RFP?',
      proposalBtn: 'Open qualified proposal request',
    },
    ar: {
      eyebrow: 'تواصل معنا',
      title: 'اتصل بمكتب BEST Conseils',
      subtitle: 'فريقنا الهندسي في خدمتكم للاستفسارات التقنية والشراكات وطلبات العروض.',
      infoTitle: 'المقر الرئيسي — تونس',
      guineaTitle: 'الفرع الدولي',
      mapTitle: 'موقعنا بأريانة — تونس قرطاج',
      proposalHint: 'هل تحضّرون لطلب عروض محدد؟',
      proposalBtn: 'تقديم طلب عرض مفصل',
    },
  }[loc];

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: copy.title,
    url: `${COMPANY_INFO.siteUrl}${localePath(loc, '/contact')}`,
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.contact, path: '/contact' },
        ])}
      />
      <JsonLd data={contactPageSchema} />

      <PageBanner
        locale={loc}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.contact },
        ]}
      />

      <section className="bg-bg-alt py-14 sm:py-20">
        <div className="mx-auto grid max-w-container gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Colonne gauche : Formulaire */}
          <div className="lg:col-span-7">
            <ContactForm locale={loc} dict={dict} />
          </div>

          {/* Colonne droite : Coordonnées + Filiale + Carte */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-brand border border-line bg-white p-6 shadow-sm">
              <h2 className="font-heading text-lg font-extrabold text-brand-navy">
                {copy.infoTitle}
              </h2>
              <div className="mt-4 space-y-3.5 text-sm text-ink">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-cta" />
                  <span>
                    {COMPANY_INFO.headquarters.addressLine1}
                    <br />
                    {COMPANY_INFO.headquarters.addressLine2}
                  </span>
                </div>
                <a
                  href={COMPANY_INFO.contact.phoneHref}
                  className="flex items-center gap-3 font-semibold text-brand-navy hover:text-brand-blue"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-blue" />
                  <span dir="ltr">{COMPANY_INFO.contact.phoneDisplay}</span>
                </a>
                <div className="flex items-center gap-3 text-muted">
                  <Printer className="h-4 w-4 shrink-0 text-muted" />
                  <span dir="ltr">Fax : {COMPANY_INFO.contact.faxDisplay}</span>
                </div>
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="flex items-center gap-3 font-semibold text-brand-navy hover:text-brand-blue"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{COMPANY_INFO.contact.email}</span>
                </a>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <div>
                    <p className="font-medium">{dict.footer.hoursValue}</p>
                    <p className="text-xs text-muted">{dict.footer.closedValue}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4">
                <a
                  href={COMPANY_INFO.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-brand bg-emerald-600 px-4 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Business</span>
                </a>
                <a
                  href={COMPANY_INFO.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-brand bg-brand-navy px-4 text-xs font-bold text-white hover:bg-brand-blue"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Bloc Filiale Guinée */}
            <div className="rounded-brand border border-line bg-brand-navy p-6 text-white">
              <div className="flex items-center gap-2.5">
                <Globe2 className="h-5 w-5 text-brand-red-light" />
                <h3 className="font-heading text-base font-extrabold">{copy.guineaTitle}</h3>
              </div>
              <p className="mt-2 font-heading text-lg font-bold">BEST Conseils Guinée</p>
              <p className="mt-1 text-sm text-slate-200">{dict.footer.guineaLabel}</p>
            </div>

            {/* Encart Demande d'offre */}
            <div className="rounded-brand border border-line bg-white p-6">
              <p className="text-sm font-semibold text-brand-navy">{copy.proposalHint}</p>
              <ButtonLink
                href={localePath(loc, '/contact/demande-d-offre')}
                variant="secondary"
                className="mt-3 w-full"
              >
                {copy.proposalBtn}
              </ButtonLink>
            </div>

            {/* Carte embarquée */}
            <div className="overflow-hidden rounded-brand border border-line bg-white shadow-sm">
              <div className="border-b border-line px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-navy">
                {copy.mapTitle}
              </div>
              <iframe
                title="Localisation BEST Conseils Ariana Tunisie"
                src="https://www.openstreetmap.org/export/embed.html?bbox=10.1858%2C36.8454%2C10.2058%2C36.8574&layer=mapnik&marker=36.8514%2C10.1958"
                className="h-56 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
