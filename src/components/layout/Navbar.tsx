'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import type { Locale } from '@/types';
import { LOCALES, localePath, stripLocalePrefix } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { COMPANY_INFO } from '@/data/company';
import { COMPANY_SUBMENU, EXPERTISE_MEGA_GROUPS } from '@/data/navigation';
import { getExpertiseBySlug } from '@/data/expertises';
import { PROJECTS } from '@/data/projects';
import { BrandLine } from '@/components/ui/BrandLine';
import { SearchModal } from './SearchModal';

export function Navbar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname() || '/';
  const canonicalPath = stripLocalePrefix(pathname);

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'company' | 'expertise' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'company' | 'expertise' | null>('expertise');
  const [searchOpen, setSearchOpen] = useState(false);

  const navWrapperRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const featuredProject = PROJECTS[0];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navWrapperRef.current && !navWrapperRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleMouseEnter = (menu: 'company' | 'expertise') => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpenMenu(menu);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const isActive = (prefix: string) => {
    if (prefix === '/') return canonicalPath === '/';
    return canonicalPath === prefix || canonicalPath.startsWith(`${prefix}/`);
  };

  return (
    <div ref={navWrapperRef} className="sticky top-0 z-40 w-full bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-brand focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {dict.skipToContent}
      </a>

      {/* Filet bicolore issu du logo */}
      <BrandLine />

      {/* Niveau 1 : Barre utilitaire (disparaît au scroll) */}
      <div
        className={`hidden overflow-hidden bg-brand-navy text-white transition-all duration-200 lg:block ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="mx-auto flex h-10 max-w-container items-center justify-between px-6 text-[13px]">
          <div className="flex items-center gap-6">
            <a
              href={COMPANY_INFO.contact.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-100 transition-colors hover:text-brand-red-light"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span dir="ltr">{COMPANY_INFO.contact.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.contact.email}`}
              className="inline-flex items-center gap-1.5 text-slate-100 transition-colors hover:text-brand-red-light"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{COMPANY_INFO.contact.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={COMPANY_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn BEST Conseils"
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <div className="h-3.5 w-px bg-white/25" aria-hidden="true" />
            <div className="flex items-center gap-1.5" role="group" aria-label="Language switcher">
              {LOCALES.map((loc, idx) => {
                const active = loc === locale;
                return (
                  <span key={loc} className="inline-flex items-center gap-1.5">
                    {idx > 0 ? <span className="text-white/35">|</span> : null}
                    <Link
                      href={localePath(loc, canonicalPath)}
                      aria-current={active ? 'true' : undefined}
                      className={`rounded px-1.5 py-0.5 uppercase transition-colors ${
                        active
                          ? 'bg-white/15 font-bold text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {loc.toUpperCase()}
                    </Link>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Niveau 2 : Barre principale */}
      <header
        className={`relative border-b border-line bg-white transition-all duration-200 ${
          scrolled ? 'shadow-brand' : ''
        }`}
      >
        <div
          className={`mx-auto flex max-w-container items-center justify-between gap-2 px-3 transition-all duration-200 sm:gap-4 sm:px-6 ${
            scrolled ? 'h-14 lg:h-16' : 'h-16 lg:h-20'
          }`}
        >
          {/* Logo */}
          <Link
            href={localePath(locale, '/')}
            className="flex min-w-0 shrink items-center gap-2 rounded-brand py-1 sm:gap-3"
            aria-label={`${dict.brand.name} — ${dict.nav.home}`}
          >
            <div
              className={`relative shrink-0 overflow-hidden transition-all duration-200 ${
                scrolled ? 'h-8 w-6 lg:h-10 lg:w-8' : 'h-9 w-7 sm:h-11 sm:w-8 lg:h-12 lg:w-9'
              }`}
            >
              <Image
                src="/images/brand/logo-best-conseils.png"
                alt="Logo BEST Conseils"
                fill
                sizes="48px"
                priority
                className="object-contain"
              />
            </div>
            <div className="flex min-w-0 flex-col leading-none">
              <span className="whitespace-nowrap font-heading text-[15px] font-extrabold tracking-tight text-brand-navy sm:text-lg lg:text-xl">
                BEST <span className="text-brand-red-cta">CONSEILS</span>
              </span>
              <span className="mt-1 hidden text-[11px] font-medium text-muted xl:block">
                {dict.brand.fullName}
              </span>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <nav aria-label="Principal" className="hidden items-center gap-4 lg:flex xl:gap-6">
            {/* Entreprise (dropdown 2 colonnes) */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('company')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'company'}
                onClick={() => setOpenMenu(openMenu === 'company' ? null : 'company')}
                className={`group relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold transition-colors xl:text-[15px] ${
                  isActive('/entreprise')
                    ? 'text-brand-blue'
                    : 'text-brand-navy hover:text-brand-blue'
                }`}
              >
                <span>{dict.nav.company}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    openMenu === 'company' ? 'rotate-180' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0 start-0 h-0.5 bg-brand-red transition-all duration-200 ${
                    isActive('/entreprise') || openMenu === 'company'
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            </div>

            {/* Expertises (méga-menu 4 colonnes) */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('expertise')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'expertise'}
                onClick={() => setOpenMenu(openMenu === 'expertise' ? null : 'expertise')}
                className={`group relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold transition-colors xl:text-[15px] ${
                  isActive('/expertises')
                    ? 'text-brand-blue'
                    : 'text-brand-navy hover:text-brand-blue'
                }`}
              >
                <span>{dict.nav.expertise}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    openMenu === 'expertise' ? 'rotate-180' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0 start-0 h-0.5 bg-brand-red transition-all duration-200 ${
                    isActive('/expertises') || openMenu === 'expertise'
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            </div>

            {[
              { href: '/projets', label: dict.nav.projects },
              { href: '/actualites', label: dict.nav.insights },
              { href: '/carrieres', label: dict.nav.careers },
              { href: '/contact', label: dict.nav.contact },
            ].map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={localePath(locale, item.href)}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative whitespace-nowrap py-2 text-sm font-semibold transition-colors xl:text-[15px] ${
                    active ? 'text-brand-blue' : 'text-brand-navy hover:text-brand-blue'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 start-0 h-0.5 bg-brand-red transition-all duration-200 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Actions droite */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={dict.nav.searchLabel}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-brand text-brand-navy transition-colors hover:bg-brand-blue-soft hover:text-brand-blue sm:h-10 sm:w-10"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              href={localePath(locale, '/contact/demande-d-offre')}
              className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-brand bg-brand-red-cta px-3 text-xs font-semibold text-white transition-colors hover:bg-brand-red-hover sm:h-10 sm:px-4 sm:text-sm lg:h-11 lg:px-5 lg:text-[15px]"
            >
              <span className="sm:hidden">{dict.common.proposalShort}</span>
              <span className="hidden sm:inline">{dict.nav.requestProposal}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-brand border border-line text-brand-navy lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Dropdown Entreprise (2 colonnes + encart) */}
        {openMenu === 'company' ? (
          <div
            onMouseEnter={() => handleMouseEnter('company')}
            onMouseLeave={handleMouseLeave}
            className="absolute inset-x-0 top-full z-40 hidden border-t-[3px] border-brand-red bg-white shadow-brand-lg lg:block"
          >
            <div className="mx-auto grid max-w-container grid-cols-12 gap-8 px-6 py-8">
              <div className="col-span-4 rounded-brand bg-bg-alt p-6">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-red-cta">
                  {dict.brand.since}
                </p>
                <p className="mt-2 font-heading text-lg font-extrabold text-brand-navy">
                  {dict.brand.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{dict.brand.tagline}</p>
                <Link
                  href={localePath(locale, '/entreprise/qui-sommes-nous')}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-red-cta"
                >
                  <span>{dict.nav.companySub.about}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </div>
              <div className="col-span-8 grid grid-cols-2 gap-3 self-center">
                {COMPANY_SUBMENU.map((sub) => (
                  <Link
                    key={sub.href}
                    href={localePath(locale, sub.href)}
                    className="flex items-center justify-between rounded-brand border border-transparent px-4 py-3 text-sm font-semibold text-brand-navy transition-colors hover:border-line hover:bg-brand-blue-soft/50 hover:text-brand-blue"
                  >
                    <span>{sub.label[locale]}</span>
                    <ArrowRight className="h-4 w-4 text-brand-red-cta rtl:rotate-180" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* Méga-menu Expertises (4 colonnes exactes + bandeau projet) */}
        {openMenu === 'expertise' ? (
          <div
            onMouseEnter={() => handleMouseEnter('expertise')}
            onMouseLeave={handleMouseLeave}
            className="absolute inset-x-0 top-full z-40 hidden border-t-[3px] border-brand-red bg-white shadow-brand-lg lg:block"
          >
            <div className="mx-auto max-w-container px-6 py-8">
              <div className="grid grid-cols-4 gap-8">
                {EXPERTISE_MEGA_GROUPS.map((group) => (
                  <div key={group.family}>
                    <p className="border-b border-line pb-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-brand-red-cta">
                      {group.title[locale]}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {group.slugs.map((slug) => {
                        const exp = getExpertiseBySlug(slug);
                        if (!exp) return null;
                        return (
                          <li key={slug}>
                            <Link
                              href={localePath(locale, `/expertises/${slug}`)}
                              className="block rounded px-2 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-brand-blue-soft hover:text-brand-blue"
                            >
                              {exp.title[locale]}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between gap-6 border-t border-line pt-5">
                {featuredProject ? (
                  <Link
                    href={localePath(locale, `/projets/${featuredProject.slug}`)}
                    className="flex items-center gap-4 rounded-brand p-1.5 transition-colors hover:bg-bg-alt"
                  >
                    <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded">
                      <Image
                        src={featuredProject.image}
                        alt={featuredProject.title[locale]}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red-cta">
                        {dict.nav.featuredProjectLabel}
                      </span>
                      <p className="font-heading text-sm font-bold text-brand-navy">
                        {featuredProject.title[locale]}
                      </p>
                    </div>
                  </Link>
                ) : null}

                <div className="flex shrink-0 items-center gap-4">
                  <Link
                    href={localePath(locale, '/projets')}
                    className="text-sm font-semibold text-brand-blue hover:underline"
                  >
                    {dict.nav.discoverProjects}
                  </Link>
                  <Link
                    href={localePath(locale, '/expertises')}
                    className="inline-flex h-10 items-center gap-2 rounded-brand bg-brand-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-blue"
                  >
                    <span>{dict.nav.allExpertises}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      {/* Tiroir Mobile plein écran bleu marine (< 1024px) */}
      {mobileOpen ? (
        <div
          className={`fixed inset-x-0 bottom-0 z-50 overflow-y-auto bg-brand-navy px-5 pb-24 pt-5 text-white lg:hidden ${
            scrolled ? 'top-[60px]' : 'top-[68px]'
          }`}
        >
          <div className="mb-4">
            <Link
              href={localePath(locale, '/contact/demande-d-offre')}
              className="flex min-h-[48px] w-full items-center justify-center rounded-brand bg-brand-red-cta px-4 text-base font-bold text-white shadow-sm hover:bg-brand-red-hover"
            >
              {dict.nav.requestProposal}
            </Link>
          </div>
          <nav aria-label="Menu mobile" className="space-y-3">
            <Link
              href={localePath(locale, '/')}
              className="flex min-h-[48px] items-center rounded-brand px-3 text-lg font-semibold hover:bg-white/10"
            >
              {dict.nav.home}
            </Link>

            {/* Accordéon Entreprise */}
            <div className="border-t border-white/15 pt-2">
              <button
                type="button"
                aria-expanded={mobileAccordion === 'company'}
                onClick={() =>
                  setMobileAccordion(mobileAccordion === 'company' ? null : 'company')
                }
                className="flex min-h-[48px] w-full items-center justify-between px-3 text-lg font-semibold"
              >
                <span>{dict.nav.company}</span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${
                    mobileAccordion === 'company' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'company' ? (
                <ul className="space-y-1 ps-4 pt-1">
                  {COMPANY_SUBMENU.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={localePath(locale, sub.href)}
                        className="flex min-h-[44px] items-center rounded px-3 text-sm text-slate-200 hover:bg-white/10 hover:text-white"
                      >
                        {sub.label[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            {/* Accordéon Expertises */}
            <div className="border-t border-white/15 pt-2">
              <button
                type="button"
                aria-expanded={mobileAccordion === 'expertise'}
                onClick={() =>
                  setMobileAccordion(mobileAccordion === 'expertise' ? null : 'expertise')
                }
                className="flex min-h-[48px] w-full items-center justify-between px-3 text-lg font-semibold"
              >
                <span>{dict.nav.expertise}</span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${
                    mobileAccordion === 'expertise' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'expertise' ? (
                <div className="space-y-3 ps-4 pt-2">
                  <Link
                    href={localePath(locale, '/expertises')}
                    className="inline-block text-sm font-bold text-brand-red-light underline"
                  >
                    {dict.nav.allExpertises}
                  </Link>
                  {EXPERTISE_MEGA_GROUPS.map((group) => (
                    <div key={group.family}>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        {group.title[locale]}
                      </p>
                      <ul className="mt-1 space-y-0.5">
                        {group.slugs.map((slug) => {
                          const exp = getExpertiseBySlug(slug);
                          if (!exp) return null;
                          return (
                            <li key={slug}>
                              <Link
                                href={localePath(locale, `/expertises/${slug}`)}
                                className="flex min-h-[40px] items-center text-sm text-slate-200 hover:text-white"
                              >
                                {exp.title[locale]}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {[
              { href: '/projets', label: dict.nav.projects },
              { href: '/actualites', label: dict.nav.insights },
              { href: '/carrieres', label: dict.nav.careers },
              { href: '/contact', label: dict.nav.contact },
            ].map((item) => (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                className="flex min-h-[48px] items-center border-t border-white/15 px-3 pt-2 text-lg font-semibold hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Pied du tiroir mobile */}
          <div className="mt-8 space-y-4 border-t border-white/20 pt-6 text-sm">
            <div className="flex items-center gap-3">
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={localePath(loc, canonicalPath)}
                  className={`rounded-brand px-3 py-2 font-bold uppercase ${
                    loc === locale
                      ? 'bg-brand-red-cta text-white'
                      : 'bg-white/10 text-slate-200'
                  }`}
                >
                  {loc.toUpperCase()}
                </Link>
              ))}
            </div>
            <div className="space-y-2 text-slate-200">
              <a href={COMPANY_INFO.contact.phoneHref} className="flex items-center gap-2 py-1">
                <Phone className="h-4 w-4 text-brand-red-light" />
                <span dir="ltr">{COMPANY_INFO.contact.phoneDisplay}</span>
              </a>
              <a href={`mailto:${COMPANY_INFO.contact.email}`} className="flex items-center gap-2 py-1">
                <Mail className="h-4 w-4 text-brand-red-light" />
                <span>{COMPANY_INFO.contact.email}</span>
              </a>
              <a
                href={COMPANY_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-1"
              >
                <MessageCircle className="h-4 w-4 text-brand-red-light" />
                <span>WhatsApp Business</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        locale={locale}
        dict={dict}
      />
    </div>
  );
}
