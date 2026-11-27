import { ArrowRight, FileText } from 'lucide-react';
import type { Locale } from '@/types';
import { localePath } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function CtaBanner({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand-blue to-brand-navy py-16 text-white sm:py-20">
      <div className="blueprint absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-container flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-brand-red-light">
            {dict.ctaBanner.eyebrow}
          </p>
          <h2 className="mt-2.5 font-heading text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
            {dict.ctaBanner.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-200">
            {dict.ctaBanner.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <ButtonLink
            href={localePath(locale, '/contact/demande-d-offre')}
            variant="primary"
            size="lg"
          >
            <span>{dict.ctaBanner.primary}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </ButtonLink>
          <ButtonLink
            href={localePath(locale, '/entreprise/qui-sommes-nous')}
            variant="outline-white"
            size="lg"
          >
            <FileText className="h-4 w-4" />
            <span>{dict.ctaBanner.secondary}</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
