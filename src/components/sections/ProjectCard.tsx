import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import type { Locale, ProjectItem } from '@/types';
import { localePath } from '@/i18n/config';
import { Badge } from '@/components/ui/Badge';

export function ProjectCard({
  project,
  locale,
  ctaLabel,
}: {
  project: ProjectItem;
  locale: Locale;
  ctaLabel: string;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-brand border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-brand">
      <Link
        href={localePath(locale, `/projets/${project.slug}`)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-bg-alt"
      >
        <Image
          src={project.image}
          alt={project.title[locale]}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-navy/60 to-transparent" />
        <span className="absolute bottom-3 start-3 rounded bg-brand-navy/90 px-2.5 py-1 text-xs font-semibold text-white">
          {project.missionLabel[locale]}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="h-3.5 w-3.5 text-brand-red-cta" />
            {project.country[locale]}
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1 font-mono">
            <Calendar className="h-3.5 w-3.5 text-brand-blue" />
            {project.year}
          </span>
          <span className="ms-auto font-semibold text-brand-blue">{project.donorShort}</span>
        </div>

        <h3 className="mt-3 font-heading text-lg font-extrabold leading-snug text-brand-navy group-hover:text-brand-blue">
          <Link href={localePath(locale, `/projets/${project.slug}`)}>
            {project.title[locale]}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {project.summary[locale]}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags[locale].map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
          <span className="font-semibold text-ink">{project.clientShort}</span>
          <Link
            href={localePath(locale, `/projets/${project.slug}`)}
            className="inline-flex items-center gap-1 font-bold text-brand-red-cta hover:underline"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </article>
  );
}
