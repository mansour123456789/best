import Link from 'next/link';
import Image from 'next/image';
import { Clock, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { Locale } from '@/types';
import { LOCALES, localePath } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { COMPANY_INFO } from '@/data/company';
import { COMPANY_SUBMENU } from '@/data/navigation';
import { BrandLine } from '@/components/ui/BrandLine';

const FOOTER_EXPERTISES = [
  { slug: 'routes-et-autoroutes', fr: 'Routes et autoroutes', en: 'Roads and highways', ar: 'الطرقات والطرقات السيارة' },
  { slug: 'ouvrages-d-art', fr: "Ouvrages d'art", en: 'Bridges & structures', ar: 'المنشآت الفنية والجسور' },
  { slug: 'aeroports', fr: 'Aéroports', en: 'Airports', ar: 'المطارات' },
  { slug: 'ports', fr: 'Ports', en: 'Ports', ar: 'الموانئ' },
  { slug: 'chemins-de-fer', fr: 'Chemins de fer', en: 'Railways', ar: 'السكك الحديدية' },
  { slug: 'hydrologie-et-hydraulique', fr: 'Eau & hydraulique', en: 'Water & hydraulics', ar: 'المياه والهيدروليك' },
  { slug: 'amenagement-urbain-et-vrd', fr: 'Aménagement & VRD', en: 'Urban & VRD', ar: 'التهيئة الحضرية' },
  { slug: 'suivi-et-controle-de-chantier', fr: 'Suivi de chantier', en: 'Site supervision', ar: 'مراقبة الأشغال' },
] as const;

export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <footer className="bg-brand-navy pb-16 text-slate-200 lg:pb-0">
      <BrandLine />
      <div className="mx-auto max-w-container px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Colonne 1 : Présentation & logo */}
          <div className="lg:col-span-4">
            <Link href={localePath(locale, '/')} className="inline-flex items-center gap-3">
              <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded bg-white p-1">
                <Image
                  src="/images/brand/logo-best-conseils.png"
                  alt="Logo BEST Conseils"
                  fill
                  sizes="44px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <p className="font-heading text-xl font-extrabold text-white">BEST CONSEILS</p>
                <p className="text-xs font-medium text-brand-red-light">{dict.brand.since}</p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {dict.brand.fullName}. {dict.brand.tagline}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={COMPANY_INFO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn BEST Conseils"
                className="flex h-10 w-10 items-center justify-center rounded-brand bg-white/10 text-white transition-colors hover:bg-brand-red-cta"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={COMPANY_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp BEST Conseils"
                className="flex h-10 w-10 items-center justify-center rounded-brand bg-white/10 text-white transition-colors hover:bg-brand-red-cta"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Colonne 2 : Entreprise */}
          <div className="lg:col-span-2">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-red-light">
              {dict.footer.companyCol}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY_SUBMENU.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={localePath(locale, '/carrieres')}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {dict.nav.careers}
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Expertises */}
          <div className="lg:col-span-3">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-red-light">
              {dict.footer.expertiseCol}
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {FOOTER_EXPERTISES.map((exp) => (
                <li key={exp.slug}>
                  <Link
                    href={localePath(locale, `/expertises/${exp.slug}`)}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {exp[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Contact & Horaires cohérents */}
          <div className="lg:col-span-3">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-red-light">
              {dict.footer.contactCol}
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" />
                <span>
                  {COMPANY_INFO.headquarters.addressLine1}
                  <br />
                  {COMPANY_INFO.headquarters.addressLine2}
                </span>
              </div>
              <a
                href={COMPANY_INFO.contact.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-red-light" />
                <span dir="ltr">{COMPANY_INFO.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-red-light" />
                <span>{COMPANY_INFO.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" />
                <div>
                  <p>{dict.footer.hoursValue}</p>
                  <p className="text-slate-400">{dict.footer.closedValue}</p>
                </div>
              </div>
              <p className="border-t border-white/10 pt-2.5 text-xs text-slate-300">
                {dict.footer.guineaLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Barre légale basse */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>{dict.brand.copyright}</p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={localePath(locale, '/mentions-legales')}
              className="hover:text-white hover:underline"
            >
              {dict.footer.legal}
            </Link>
            <Link
              href={localePath(locale, '/politique-de-confidentialite')}
              className="hover:text-white hover:underline"
            >
              {dict.footer.privacy}
            </Link>
            <Link
              href={localePath(locale, '/plan-du-site')}
              className="hover:text-white hover:underline"
            >
              {dict.footer.sitemap}
            </Link>
            <span className="text-white/25">|</span>
            <div className="flex items-center gap-2">
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={localePath(loc, '/')}
                  className={`uppercase ${
                    loc === locale ? 'font-bold text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {loc.toUpperCase()}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
