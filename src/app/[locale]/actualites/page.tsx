import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { ARTICLES } from '@/data/articles';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { CtaBanner } from '@/components/layout/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const titles = {
    fr: 'Actualités & Notes techniques — BEST Conseils',
    en: 'Insights & Technical Briefings — BEST Conseils',
    ar: 'المستجدات والمقالات التقنية — BEST Conseils',
  };
  const descriptions = {
    fr: 'Retours d’expérience d’ingénierie, normes bailleurs, conception routière 3D, hydraulique et diagnostics d’ouvrages.',
    en: 'Engineering briefings on 3D road design, donor-funded supervision, hydraulic resilience, and bridge diagnostics.',
    ar: 'مقالات وتحليلات هندسية حول التصميم ثلاثي الأبعاد، مراقبة الأشغال، الهيدروليك وتشخيص الجسور.',
  };
  return buildPageMetadata({
    locale: loc,
    path: '/actualites',
    title: titles[loc],
    description: descriptions[loc],
  });
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.insights, path: '/actualites' },
        ])}
      />
      <PageBanner
        locale={loc}
        eyebrow={dict.home.insightsEyebrow}
        title={dict.nav.insights}
        subtitle={dict.home.insightsTitle}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.insights },
        ]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-container gap-8 px-4 sm:px-6 md:grid-cols-2">
          {ARTICLES.map((art) => (
            <article
              key={art.slug}
              className="flex flex-col overflow-hidden rounded-brand border border-line bg-white transition-shadow hover:shadow-brand"
            >
              <Link
                href={localePath(loc, `/actualites/${art.slug}`)}
                className="relative aspect-[16/9] w-full overflow-hidden bg-bg-alt"
              >
                <Image
                  src={art.image}
                  alt={art.title[loc]}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="font-bold uppercase tracking-wider text-brand-red-cta">
                    {art.category[loc]}
                  </span>
                  <span className="font-mono">
                    {art.publishedAt} · {art.readTimeMinutes} {dict.common.minRead}
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-xl font-extrabold text-brand-navy">
                  <Link href={localePath(loc, `/actualites/${art.slug}`)} className="hover:text-brand-blue">
                    {art.title[loc]}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {art.excerpt[loc]}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
                  <span className="font-semibold text-ink">{art.author}</span>
                  <Link
                    href={localePath(loc, `/actualites/${art.slug}`)}
                    className="inline-flex items-center gap-1 font-bold text-brand-blue hover:text-brand-red-cta"
                  >
                    <span>{dict.home.readArticle}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
