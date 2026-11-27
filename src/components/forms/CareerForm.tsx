'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Send } from 'lucide-react';
import type { Locale } from '@/types';
import { localePath } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { CAREER_OPENINGS } from '@/data/careers';

export function CareerForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const labels = {
    position: locale === 'ar' ? 'الخطة المطلوبة' : locale === 'en' ? 'Target position' : 'Poste visé',
    spontaneous:
      locale === 'ar'
        ? 'ترشح تلقائي (مهندس / تقني)'
        : locale === 'en'
          ? 'Spontaneous application'
          : 'Candidature spontanée',
    experience:
      locale === 'ar' ? 'سنوات الخبرة' : locale === 'en' ? 'Years of experience' : "Années d'expérience",
    linkedin:
      locale === 'ar'
        ? 'رابط LinkedIn أو السيرة الذاتية'
        : locale === 'en'
          ? 'LinkedIn profile or portfolio URL'
          : 'Profil LinkedIn ou lien CV',
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const fd = new FormData(e.currentTarget);
    const payload = {
      locale,
      fullName: String(fd.get('fullName') || ''),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      position: String(fd.get('position') || ''),
      experienceYears: String(fd.get('experienceYears') || ''),
      linkedinOrPortfolio: String(fd.get('linkedinOrPortfolio') || ''),
      message: String(fd.get('message') || ''),
      consent: fd.get('consent') === 'on',
      website: String(fd.get('website') || ''),
    };

    try {
      const res = await fetch('/api/careers', {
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
          <label htmlFor="r-name" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.fullName} *
          </label>
          <input
            id="r-name"
            name="fullName"
            type="text"
            required
            minLength={2}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="r-pos" className="block text-sm font-semibold text-brand-navy">
            {labels.position} *
          </label>
          <select
            id="r-pos"
            name="position"
            required
            className="mt-1.5 h-12 w-full rounded-brand border border-line bg-white px-3.5 text-sm text-ink"
          >
            {CAREER_OPENINGS.map((job) => (
              <option key={job.id} value={job.title[locale]}>
                {job.title[locale]}
              </option>
            ))}
            <option value={labels.spontaneous}>{labels.spontaneous}</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="r-email" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.email} *
          </label>
          <input
            id="r-email"
            name="email"
            type="email"
            required
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="r-phone" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.phone} *
          </label>
          <input
            id="r-phone"
            name="phone"
            type="tel"
            required
            minLength={6}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="r-exp" className="block text-sm font-semibold text-brand-navy">
            {labels.experience} *
          </label>
          <input
            id="r-exp"
            name="experienceYears"
            type="text"
            required
            placeholder="5 ans"
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
      </div>

      <div>
        <label htmlFor="r-li" className="block text-sm font-semibold text-brand-navy">
          {labels.linkedin}
        </label>
        <input
          id="r-li"
          name="linkedinOrPortfolio"
          type="url"
          placeholder="https://linkedin.com/in/..."
          className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
        />
      </div>

      <div>
        <label htmlFor="r-msg" className="block text-sm font-semibold text-brand-navy">
          {dict.forms.message} *
        </label>
        <textarea
          id="r-msg"
          name="message"
          required
          minLength={10}
          rows={4}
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
        className="inline-flex h-12 items-center justify-center gap-2 rounded-brand bg-brand-red-cta px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-hover disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>{loading ? dict.forms.submitting : dict.forms.submitCareer}</span>
      </button>
    </form>
  );
}
