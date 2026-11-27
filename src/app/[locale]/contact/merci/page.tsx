import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildPageMetadata } from '@/lib/seo';
import { ButtonLink } from '@/components/ui/ButtonLink';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  return buildPageMetadata({
    locale: loc,
    path: '/contact/merci',
    title: 'Confirmation — BEST Conseils',
    description: 'Votre demande a bien été enregistrée par BEST Conseils.',
  });
}

export default async function ThankYouPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ ref?: string }>;
}) {
  const { locale } = await params;
  const { ref } = await searchParams;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const copy = {
    fr: {
      title: 'Merci, votre demande a bien été transmise',
      desc: 'Notre équipe d’ingénieurs a enregistré votre message et reviendra vers vous dans les plus brefs délais (sous 48h ouvrées).',
      refLabel: 'Numéro de référence',
      backHome: 'Retour à l’accueil',
      viewProjects: 'Découvrir nos projets',
    },
    en: {
      title: 'Thank you, your inquiry has been received',
      desc: 'Our engineering team has logged your request and will reply within 48 business hours.',
      refLabel: 'Reference ID',
      backHome: 'Back to home',
      viewProjects: 'Explore our projects',
    },
    ar: {
      title: 'شكراً لكم، تم تسجيل طلبكم بنجاح',
      desc: 'سيتولى فريقنا الهندسي دراسة طلبكم والرد عليكم في غضون 48 ساعة عمل.',
      refLabel: 'رقم المرجع',
      backHome: 'العودة إلى الرئيسية',
      viewProjects: 'استعراض المشاريع',
    },
  }[loc];

  return (
    <section className="bg-bg-alt py-20 sm:py-28">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <div className="rounded-brand border border-line bg-white p-8 shadow-brand sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 font-heading text-2xl font-extrabold text-brand-navy sm:text-3xl">
            {copy.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{copy.desc}</p>
          {ref ? (
            <div className="mt-6 rounded-brand border border-line bg-bg-alt px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">
                {copy.refLabel}
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-brand-red-cta">{ref}</p>
            </div>
          ) : null}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={localePath(loc, '/')} variant="primary">
              {copy.backHome}
            </ButtonLink>
            <ButtonLink href={localePath(loc, '/projets')} variant="secondary">
              {copy.viewProjects}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
