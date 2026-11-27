'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Send } from 'lucide-react';
import type { Locale } from '@/types';
import { localePath } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { EXPERTISES } from '@/data/expertises';

export function ProposalForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const fd = new FormData(e.currentTarget);
    const payload = {
      locale,
      fullName: String(fd.get('fullName') || ''),
      organization: String(fd.get('organization') || ''),
      role: String(fd.get('role') || ''),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      country: String(fd.get('country') || ''),
      sector: String(fd.get('sector') || ''),
      donor: String(fd.get('donor') || ''),
      missionPhase: String(fd.get('missionPhase') || ''),
      timeline: String(fd.get('timeline') || ''),
      message: String(fd.get('message') || ''),
      consent: fd.get('consent') === 'on',
      website: String(fd.get('website') || ''),
    };

    try {
      const res = await fetch('/api/proposal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { success?: boolean; referenceId?: string };
      if (!res.ok || !data.success) {
        setErrorMsg(dict.forms.errorGeneric);
        setLoading(false);
        return;
      }
      router.push(
        `${localePath(locale, '/contact/merci')}?ref=${encodeURIComponent(data.referenceId || '')}`
      );
    } catch {
      setErrorMsg(dict.forms.errorGeneric);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-brand border border-line bg-white p-6 shadow-brand sm:p-8">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="p-name" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.fullName} *
          </label>
          <input
            id="p-name"
            name="fullName"
            type="text"
            required
            minLength={2}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="p-org" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.organization} *
          </label>
          <input
            id="p-org"
            name="organization"
            type="text"
            required
            minLength={2}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="p-role" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.role} *
          </label>
          <input
            id="p-role"
            name="role"
            type="text"
            required
            minLength={2}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="p-email" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.email} *
          </label>
          <input
            id="p-email"
            name="email"
            type="email"
            required
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="p-phone" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.phone} *
          </label>
          <input
            id="p-phone"
            name="phone"
            type="tel"
            required
            minLength={6}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="p-sector" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.sector} *
          </label>
          <select
            id="p-sector"
            name="sector"
            required
            className="mt-1.5 h-12 w-full rounded-brand border border-line bg-white px-3.5 text-sm text-ink"
          >
            {EXPERTISES.map((exp) => (
              <option key={exp.slug} value={exp.title[locale]}>
                {exp.title[locale]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="p-phase" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.missionPhase} *
          </label>
          <select
            id="p-phase"
            name="missionPhase"
            required
            className="mt-1.5 h-12 w-full rounded-brand border border-line bg-white px-3.5 text-sm text-ink"
          >
            <option value="APS / APD / DCE">APS / APD / DCE</option>
            <option value="Suivi & contrôle de chantier">
              {locale === 'ar'
                ? 'متابعة ومراقبة الأشغال'
                : locale === 'en'
                  ? 'Works supervision & QA/QC'
                  : 'Suivi & contrôle de chantier'}
            </option>
            <option value="Faisabilité / EIES">
              {locale === 'ar'
                ? 'دراسة جدوى وأثر بيئي'
                : locale === 'en'
                  ? 'Feasibility & ESIA'
                  : 'Faisabilité économique & EIES'}
            </option>
            <option value="AMO / Diagnostic">
              {locale === 'ar'
                ? 'مساعدة فنية وتشخيص'
                : locale === 'en'
                  ? 'Owner’s Engineer / Diagnostics'
                  : 'Assistance technique (AMO) / Diagnostic'}
            </option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="p-country" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.country} *
          </label>
          <input
            id="p-country"
            name="country"
            type="text"
            required
            defaultValue={locale === 'ar' ? 'تونس' : locale === 'en' ? 'Tunisia' : 'Tunisie'}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="p-donor" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.donor}
          </label>
          <input
            id="p-donor"
            name="donor"
            type="text"
            placeholder="BAD, BEI, KfW, AFD, BOAD..."
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="p-timeline" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.timeline}
          </label>
          <input
            id="p-timeline"
            name="timeline"
            type="text"
            placeholder="Q1 2027"
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
      </div>

      <div>
        <label htmlFor="p-message" className="block text-sm font-semibold text-brand-navy">
          {dict.forms.message} *
        </label>
        <textarea
          id="p-message"
          name="message"
          required
          minLength={15}
          rows={5}
          className="mt-1.5 w-full rounded-brand border border-line p-3.5 text-sm text-ink"
        />
      </div>

      <label className="flex items-start gap-3 text-xs leading-relaxed text-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 rounded border-line text-brand-blue"
        />
        <span>{dict.forms.consent}</span>
      </label>

      {errorMsg ? (
        <p role="alert" className="rounded-brand bg-red-50 px-4 py-3 text-sm font-semibold text-brand-red-hover">
          {errorMsg}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-brand bg-brand-red-cta px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-hover disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        <span>{loading ? dict.forms.submitting : dict.forms.submitProposal}</span>
      </button>
    </form>
  );
}
