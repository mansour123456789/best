import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import type { Locale } from '@/types';
import { LOCALES, isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { ARTICLES, getArticleBySlug } from '@/data/articles';
import { COMPANY_INFO } from '@/data/company';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageBanner } from '@/components/layout/PageBanner';
import { CtaBanner } from '@/components/layout/CtaBanner';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    ARTICLES.map((art) => ({ locale, slug: art.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Actualité | BEST Conseils' };

  return buildPageMetadata({
    locale: loc,
    path: `/actualites/${article.slug}`,
    title: `${article.title[loc]} — BEST Conseils`,
    description: article.excerpt[loc],
    type: 'article',
    publishedTime: article.publishedAt,
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const dict = getDictionary(loc);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title[loc],
    description: article.excerpt[loc],
    datePublished: article.publishedAt,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'BEST Conseils',
      url: COMPANY_INFO.siteUrl,
    },
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(loc, [
          { name: dict.common.home, path: '/' },
          { name: dict.nav.insights, path: '/actualites' },
          { name: article.title[loc], path: `/actualites/${article.slug}` },
        ])}
      />
      <JsonLd data={articleJsonLd} />

      <PageBanner
        locale={loc}
        eyebrow={`${article.category[loc]} · ${article.publishedAt}`}
        title={article.title[loc]}
        subtitle={article.excerpt[loc]}
        image={article.image}
        breadcrumbs={[
          { label: dict.common.home, href: '/' },
          { label: dict.nav.insights, href: '/actualites' },
          { label: article.title[loc] },
        ]}
      />

      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href={localePath(loc, '/actualites')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-red-cta"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            <span>{dict.common.backToList}</span>
          </Link>

          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-brand shadow-brand">
            <Image
              src={article.image}
              alt={article.title[loc]}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4 text-xs text-muted">
            <span>
              <strong className="text-brand-navy">{article.author}</strong> — {article.authorRole[loc]}
            </span>
            <span className="font-mono">
              {article.readTimeMinutes} {dict.common.minRead}
            </span>
          </div>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink sm:text-lg">
            {article.content[loc].map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </article>

      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
