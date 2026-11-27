'use client';

import { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import type { ExpertiseFamilyId, Locale, ProjectItem } from '@/types';
import type { Dictionary } from '@/i18n/get-dictionary';
import { EXPERTISE_FAMILIES } from '@/data/expertises';
import { ProjectCard } from '@/components/sections/ProjectCard';

export function ProjectsExplorer({
  projects,
  locale,
  dict,
}: {
  projects: ProjectItem[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [familyFilter, setFamilyFilter] = useState<'all' | ExpertiseFamilyId>('all');
  const [countryFilter, setCountryFilter] = useState<'all' | 'TN' | 'GN' | 'INT'>('all');
  const [missionFilter, setMissionFilter] = useState<'all' | ProjectItem['missionType']>('all');
  const [donorFilter, setDonorFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  const donors = useMemo(() => {
    const set = new Set(projects.map((p) => p.donorShort));
    return Array.from(set).sort();
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => {
        if (familyFilter !== 'all' && p.family !== familyFilter) return false;
        if (countryFilter !== 'all' && p.countryCode !== countryFilter) return false;
        if (missionFilter !== 'all' && p.missionType !== missionFilter) return false;
        if (donorFilter !== 'all' && p.donorShort !== donorFilter) return false;
        if (q) {
          const hay = `${p.title[locale]} ${p.summary[locale]} ${p.client} ${p.donor}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.year - a.year);
  }, [projects, familyFilter, countryFilter, missionFilter, donorFilter, query, locale]);

  const resetAll = () => {
    setFamilyFilter('all');
    setCountryFilter('all');
    setMissionFilter('all');
    setDonorFilter('all');
    setQuery('');
  };

  const labels = {
    expertise: locale === 'ar' ? 'مجال الخبرة' : locale === 'en' ? 'Discipline' : 'Domaine',
    country: locale === 'ar' ? 'البلد' : locale === 'en' ? 'Country' : 'Pays',
    mission: locale === 'ar' ? 'المهمة' : locale === 'en' ? 'Scope' : 'Mission',
    donor: locale === 'ar' ? 'الممول' : locale === 'en' ? 'Lender' : 'Bailleur',
    search:
      locale === 'ar'
        ? 'ابحث باسم المشروع أو الحريف…'
        : locale === 'en'
          ? 'Search by project, client, lender…'
          : 'Rechercher par projet, client, bailleur…',
    tunisia: locale === 'ar' ? 'تونس' : locale === 'en' ? 'Tunisia' : 'Tunisie',
    guinea: locale === 'ar' ? 'غينيا' : locale === 'en' ? 'Guinea' : 'Guinée',
    international: locale === 'ar' ? 'تونس وغينيا' : locale === 'en' ? 'Multi-country' : 'Multi-pays',
    etudes: locale === 'ar' ? 'دراسات وتصميم' : locale === 'en' ? 'Design studies' : 'Études & Conception',
    suivi: locale === 'ar' ? 'مراقبة الأشغال' : locale === 'en' ? 'Supervision' : 'Suivi de chantier',
    assistance: locale === 'ar' ? 'مساعدة وتشخيص' : locale === 'en' ? 'Advisory & Audit' : 'Assistance & Diagnostic',
    mixte: locale === 'ar' ? 'دراسات ومراقبة' : locale === 'en' ? 'Design & Supervision' : 'Études & Suivi',
  };

  return (
    <div>
      {/* Barre de filtres */}
      <div className="rounded-brand border border-line bg-bg-alt p-5">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <label htmlFor="proj-search" className="block text-xs font-bold uppercase tracking-wider text-muted">
              {dict.common.filterBy}
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute start-3 top-3.5 h-4 w-4 text-muted" />
              <input
                id="proj-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={labels.search}
                className="h-11 w-full rounded-brand border border-line bg-white pe-3 ps-9 text-sm text-ink"
              />
            </div>
          </div>

          <div>
            <label htmlFor="proj-family" className="block text-xs font-bold uppercase tracking-wider text-muted">
              {labels.expertise}
            </label>
            <select
              id="proj-family"
              value={familyFilter}
              onChange={(e) => setFamilyFilter(e.target.value as 'all' | ExpertiseFamilyId)}
              className="mt-1.5 h-11 w-full rounded-brand border border-line bg-white px-3 text-sm text-ink"
            >
              <option value="all">{dict.common.all}</option>
              {EXPERTISE_FAMILIES.map((fam) => (
                <option key={fam.id} value={fam.id}>
                  {fam.title[locale]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="proj-country" className="block text-xs font-bold uppercase tracking-wider text-muted">
              {labels.country}
            </label>
            <select
              id="proj-country"
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value as 'all' | 'TN' | 'GN' | 'INT')}
              className="mt-1.5 h-11 w-full rounded-brand border border-line bg-white px-3 text-sm text-ink"
            >
              <option value="all">{dict.common.all}</option>
              <option value="TN">{labels.tunisia}</option>
              <option value="GN">{labels.guinea}</option>
              <option value="INT">{labels.international}</option>
            </select>
          </div>

          <div>
            <label htmlFor="proj-mission" className="block text-xs font-bold uppercase tracking-wider text-muted">
              {labels.mission}
            </label>
            <select
              id="proj-mission"
              value={missionFilter}
              onChange={(e) =>
                setMissionFilter(e.target.value as 'all' | ProjectItem['missionType'])
              }
              className="mt-1.5 h-11 w-full rounded-brand border border-line bg-white px-3 text-sm text-ink"
            >
              <option value="all">{dict.common.all}</option>
              <option value="etudes">{labels.etudes}</option>
              <option value="suivi">{labels.suivi}</option>
              <option value="assistance">{labels.assistance}</option>
              <option value="mixte">{labels.mixte}</option>
            </select>
          </div>

          <div>
            <label htmlFor="proj-donor" className="block text-xs font-bold uppercase tracking-wider text-muted">
              {labels.donor}
            </label>
            <select
              id="proj-donor"
              value={donorFilter}
              onChange={(e) => setDonorFilter(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-brand border border-line bg-white px-3 text-sm text-ink"
            >
              <option value="all">{dict.common.all}</option>
              {donors.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5 text-sm">
          <p className="font-semibold text-brand-navy">
            <span className="font-mono text-brand-red-cta">{filtered.length}</span>{' '}
            {filtered.length <= 1 ? dict.common.projectCountSingle : dict.common.projectsCount}
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-brand-red-cta"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{dict.common.resetFilters}</span>
          </button>
        </div>
      </div>

      {/* Grille des projets */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-brand border border-line bg-white p-12 text-center">
          <p className="text-base text-muted">{dict.common.noResults}</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              ctaLabel={dict.common.viewDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
}
