import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe2,
  MapPin,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import type { Locale } from '@/types';
import { isValidLocale, localePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildPageMetadata } from '@/lib/seo';
import { KEY_FIGURES } from '@/data/company';
import { EXPERTISES } from '@/data/expertises';
import { PROJECTS } from '@/data/projects';
import { CLIENTS, CLIENTS_AND_DONORS, DONORS } from '@/data/clients';
import { ARTICLES } from '@/data/articles';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ExpertiseIcon } from '@/components/ui/ExpertiseIcon';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { WorldPresenceMap } from '@/components/sections/WorldPresenceMap';
import { CtaBanner } from '@/components/layout/CtaBanner';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';

  const meta = {
    fr: {
      title: "BEST Conseils — Bureau d'Études et de Suivi des Travaux",
      description:
        "Bureau d'études techniques depuis 2006 (Tunisie & Guinée) : routes, autoroutes, ouvrages d'art, aéroports, ports, rail, hydraulique, VRD et suivi de chantier.",
    },
    en: {
      title: 'BEST Conseils — Engineering & Construction Supervision Consultancy',
      description:
        'Multidisciplinary engineering consultancy since 2006 (Tunisia & Guinea): highways, bridges, airports, ports, railways, hydraulics, VRD, and site supervision.',
    },
    ar: {
      title: 'BEST Conseils — مكتب الدراسات ومتابعة الأشغال منذ 2006',
      description:
        'مكتب دراسات هندسية منذ 2006 في تونس وغينيا: الطرقات، الجسور، المطارات، الموانئ، السكك الحديدية، المياه، التهيئة ومراقبة الأشغال.',
    },
  }[loc];

  return buildPageMetadata({
    locale: loc,
    path: '/',
    title: meta.title,
    description: meta.description,
    keywords: [
      "bureau d'études routes Tunisie",
      'étude autoroute',
      "ouvrages d'art",
      'suivi de chantier',
      'road design consultancy Tunisia',
      'infrastructure engineering consultancy Africa',
    ],
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : 'fr';
  const dict = getDictionary(loc);

  const featuredExpertises = EXPERTISES.filter((e) => e.featuredOnHome).slice(0, 6);
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);
  const latestArticles = ARTICLES.slice(0, 3);
  const marqueeLogos = [...CLIENTS_AND_DONORS, ...CLIENTS_AND_DONORS];

  return (
    <>
      {/* SECTION 1 : HERO */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <Image
          src="/images/visuals/hero-infrastructure.jpg"
          alt="Viaduc autoroutier et infrastructure moderne — BEST Conseils"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-brand-navy/92 via-brand-navy/80 to-brand-navy/55"
          aria-hidden="true"
        />
        <div className="blueprint relative mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-brand border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
              {dict.home.heroBadge}
            </span>

            <h1 className="mt-6 font-heading text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              {dict.home.heroTitle}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {dict.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink
                href={localePath(loc, '/projets')}
                variant="primary"
                size="lg"
              >
                <span>{dict.home.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </ButtonLink>
              <ButtonLink
                href={localePath(loc, '/contact')}
                variant="outline-white"
                size="lg"
              >
                <span>{dict.home.heroSecondaryCta}</span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 : BANDE DE CONFIANCE DÉFILANTE */}
      <section className="border-b border-line bg-white py-6" aria-label={dict.home.trustLabel}>
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <p className="text-center text-xs font-bold uppercase tracking-[0.12em] text-muted">
            {dict.home.trustLabel}
          </p>
        </div>
        <div className="mt-4 overflow-hidden">
          <div className="marquee-track items-center gap-10 px-4">
            {marqueeLogos.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex h-14 w-36 shrink-0 items-center justify-center rounded border border-line/60 bg-white px-3 py-2 grayscale transition duration-200 hover:grayscale-0"
              >
                <Image
                  src={item.logo}
                  alt={item.alt[loc]}
                  width={120}
                  height={44}
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 : 01 — EXPERTISES (Grille 3x2) */}
      <section className="bg-bg-alt py-16 sm:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow={dict.home.expertisesEyebrow}
              title={dict.home.expertisesTitle}
            />
            <ButtonLink href={localePath(loc, '/expertises')} variant="secondary">
              <span>{dict.home.expertisesCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredExpertises.map((exp) => (
              <Link
                key={exp.slug}
                href={localePath(loc, `/expertises/${exp.slug}`)}
                className="group relative flex flex-col overflow-hidden rounded-brand border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-brand"
              >
                <span
                  className="absolute inset-x-0 top-0 h-[3px] origin-start scale-x-0 bg-brand-red transition-transform duration-200 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-brand bg-brand-blue-soft text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                  <ExpertiseIcon name={exp.iconName} />
                </div>
                <h3 className="mt-5 font-heading text-xl font-extrabold text-brand-navy group-hover:text-brand-blue">
                  {exp.title[loc]}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {exp.shortDesc[loc]}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-red-cta">
                  <span>{dict.home.learnMore}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 : 02 — CHIFFRES CLÉS (Bleu marine + trame blueprint + séparateur incliné) */}
      <section className="section-slant blueprint relative bg-brand-navy text-white">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader
            eyebrow={dict.home.statsEyebrow}
            title={dict.home.statsTitle}
            subtitle={dict.home.statsNote}
            dark
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_FIGURES.map((fig) => (
              <div
                key={fig.id}
                className="rounded-brand border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div className="text-4xl font-extrabold text-white sm:text-5xl">
                  <AnimatedCounter
                    value={fig.value}
                    prefix={fig.prefix}
                    suffix={fig.suffix}
                  />
                </div>
                <p className="mt-3 font-heading text-base font-bold text-white">
                  {fig.label[loc]}
                </p>
                <p className="mt-1 text-xs text-slate-300">{fig.sublabel[loc]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 : 03 — NOTRE MÉTHODE (Frise 5 étapes) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader
            eyebrow={dict.home.methodEyebrow}
            title={dict.home.methodTitle}
          />

          <div className="relative mt-12">
            <div
              className="absolute inset-x-10 top-7 hidden h-0.5 bg-line lg:block"
              aria-hidden="true"
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
              {dict.home.methodSteps.map((st, idx) => (
                <div
                  key={st.step}
                  className="relative rounded-brand border border-line bg-white p-5 transition-shadow hover:shadow-brand"
                >
                  <div
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full font-mono text-sm font-bold text-white ${
                      idx === 3 ? 'bg-brand-red-cta' : 'bg-brand-blue'
                    }`}
                  >
                    {st.step}
                  </div>
                  <h3 className="mt-4 font-heading text-base font-extrabold text-brand-navy">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 : 04 — PROJETS À LA UNE */}
      <section className="bg-bg-alt py-16 sm:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow={dict.home.projectsEyebrow}
              title={dict.home.projectsTitle}
            />
            <ButtonLink href={localePath(loc, '/projets')} variant="primary">
              <span>{dict.home.projectsCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((proj) => (
              <ProjectCard
                key={proj.slug}
                project={proj}
                locale={loc}
                ctaLabel={dict.common.viewDetails}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 : 05 — PRÉSENCE INTERNATIONALE */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-container items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow={dict.home.presenceEyebrow}
              title={dict.home.presenceTitle}
              subtitle={dict.home.presenceBody}
            />

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-brand border border-line bg-bg-alt p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red-cta" />
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-brand-navy">
                    {dict.home.presenceTunisiaTitle}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">{dict.home.presenceTunisiaDesc}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-brand border border-line bg-bg-alt p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-brand-navy">
                    {dict.home.presenceGuineaTitle}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">{dict.home.presenceGuineaDesc}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-brand border border-line bg-bg-alt p-4">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-brand-navy">
                    {dict.home.presenceNetworkTitle}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">{dict.home.presenceNetworkDesc}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <ButtonLink href={localePath(loc, '/entreprise/guinee')} variant="secondary">
                <span>{dict.home.presenceCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <WorldPresenceMap locale={loc} />
          </div>
        </div>
      </section>

      {/* SECTION 8 : 06 — POURQUOI BEST CONSEILS (Bleu marine + slant) */}
      <section className="section-slant blueprint bg-brand-navy text-white">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <SectionHeader
            eyebrow={dict.home.whyEyebrow}
            title={dict.home.whyTitle}
            dark
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {dict.home.whyItems.map((item, idx) => {
              const Icon =
                idx === 0
                  ? ShieldCheck
                  : idx === 1
                    ? Clock
                    : idx === 2
                      ? Users
                      : Wrench;
              return (
                <div
                  key={item.title}
                  className="rounded-brand border border-white/15 bg-white/5 p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-brand bg-brand-red-cta text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9 : 07 — CLIENTS ET BAILLEURS DE FONDS (2 rangées nommées) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow={dict.home.clientsEyebrow}
              title={dict.home.clientsTitle}
              subtitle={dict.home.clientsSubtitle}
            />
            <ButtonLink
              href={localePath(loc, '/entreprise/clients-et-bailleurs')}
              variant="secondary"
            >
              <span>{dict.home.clientsCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </ButtonLink>
          </div>

          <div className="mt-10 space-y-10">
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-navy">
                {dict.home.clientsGroupLabel}
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {CLIENTS.map((client) => (
                  <div
                    key={client.id}
                    className="flex flex-col items-center justify-between rounded-brand border border-line bg-white p-4 text-center transition-shadow hover:shadow-brand"
                  >
                    <div className="flex h-16 w-full items-center justify-center">
                      <Image
                        src={client.logo}
                        alt={client.alt[loc]}
                        width={140}
                        height={60}
                        className="max-h-14 w-auto object-contain"
                      />
                    </div>
                    <p className="mt-3 text-xs font-bold text-brand-navy">{client.shortName}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-navy">
                {dict.home.donorsGroupLabel}
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {DONORS.map((donor) => (
                  <div
                    key={donor.id}
                    className="flex flex-col items-center justify-between rounded-brand border border-line bg-bg-alt/60 p-4 text-center transition-shadow hover:shadow-brand"
                  >
                    <div className="flex h-16 w-full items-center justify-center">
                      <Image
                        src={donor.logo}
                        alt={donor.alt[loc]}
                        width={140}
                        height={60}
                        className="max-h-14 w-auto object-contain"
                      />
                    </div>
                    <p className="mt-3 text-xs font-bold text-brand-navy">{donor.shortName}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 : 08 — ACTUALITÉS */}
      <section className="bg-bg-alt py-16 sm:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow={dict.home.insightsEyebrow}
              title={dict.home.insightsTitle}
            />
            <ButtonLink href={localePath(loc, '/actualites')} variant="secondary">
              <span>{dict.home.insightsCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestArticles.map((art) => (
              <article
                key={art.slug}
                className="flex flex-col overflow-hidden rounded-brand border border-line bg-white transition-shadow hover:shadow-brand"
              >
                <Link
                  href={localePath(loc, `/actualites/${art.slug}`)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-bg-alt"
                >
                  <Image
                    src={art.image}
                    alt={art.title[loc]}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span className="font-bold uppercase tracking-wider text-brand-red-cta">
                      {art.category[loc]}
                    </span>
                    <span className="font-mono">
                      {art.readTimeMinutes} {dict.common.minRead}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-heading text-lg font-extrabold leading-snug text-brand-navy">
                    <Link href={localePath(loc, `/actualites/${art.slug}`)} className="hover:text-brand-blue">
                      {art.title[loc]}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {art.excerpt[loc]}
                  </p>
                  <Link
                    href={localePath(loc, `/actualites/${art.slug}`)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-red-cta"
                  >
                    <span>{dict.home.readArticle}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 : BANDEAU CTA */}
      <CtaBanner locale={loc} dict={dict} />
    </>
  );
}
