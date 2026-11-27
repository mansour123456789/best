import Image from 'next/image';
import type { Locale } from '@/types';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';
import { BrandLine } from '@/components/ui/BrandLine';

interface PageBannerProps {
  locale: Locale;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({
  locale,
  eyebrow,
  title,
  subtitle,
  image = '/images/visuals/hero-infrastructure.jpg',
  breadcrumbs,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-brand-navy text-white">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        priority
        className="object-cover opacity-25"
      />
      <div
        className="blueprint absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/85 to-brand-blue/80"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-container px-4 py-14 sm:px-6 sm:py-20">
        <Breadcrumbs locale={locale} items={breadcrumbs} dark />
        {eyebrow ? (
          <p className="mt-5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-brand-red-light">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-2.5 max-w-4xl font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
      </div>
      <BrandLine />
    </section>
  );
}
