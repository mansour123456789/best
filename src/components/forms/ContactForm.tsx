'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Send } from 'lucide-react';
import type { Locale } from '@/types';
import { localePath } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';

export function ContactForm({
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
      requestType: String(fd.get('requestType') || 'info'),
      fullName: String(fd.get('fullName') || ''),
      organization: String(fd.get('organization') || ''),
      role: String(fd.get('role') || ''),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      country: String(fd.get('country') || ''),
      message: String(fd.get('message') || ''),
      consent: fd.get('consent') === 'on',
      website: String(fd.get('website') || ''),
    };

    try {
      const res = await fetch('/api/contact', {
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
      {/* Champ honeypot anti-spam caché aux utilisateurs */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div>
        <label htmlFor="c-type" className="block text-sm font-semibold text-brand-navy">
          {dict.forms.requestType} *
        </label>
        <select
          id="c-type"
          name="requestType"
          required
          defaultValue="proposal"
          className="mt-1.5 h-12 w-full rounded-brand border border-line bg-white px-3.5 text-sm text-ink"
        >
          <option value="proposal">{dict.forms.requestTypes.proposal}</option>
          <option value="info">{dict.forms.requestTypes.info}</option>
          <option value="partnership">{dict.forms.requestTypes.partnership}</option>
          <option value="career">{dict.forms.requestTypes.career}</option>
          <option value="other">{dict.forms.requestTypes.other}</option>
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.fullName} *
          </label>
          <input
            id="c-name"
            name="fullName"
            type="text"
            required
            minLength={2}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="c-org" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.organization} *
          </label>
          <input
            id="c-org"
            name="organization"
            type="text"
            required
            minLength={2}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-email" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.email} *
          </label>
          <input
            id="c-email"
            name="email"
            type="email"
            required
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="c-phone" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.phone} *
          </label>
          <input
            id="c-phone"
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
          <label htmlFor="c-role" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.role}
          </label>
          <input
            id="c-role"
            name="role"
            type="text"
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="c-country" className="block text-sm font-semibold text-brand-navy">
            {dict.forms.country} *
          </label>
          <input
            id="c-country"
            name="country"
            type="text"
            required
            defaultValue={locale === 'ar' ? 'تونس' : locale === 'en' ? 'Tunisia' : 'Tunisie'}
            className="mt-1.5 h-12 w-full rounded-brand border border-line px-3.5 text-sm text-ink"
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="block text-sm font-semibold text-brand-navy">
          {dict.forms.message} *
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          minLength={10}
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
        <span>{loading ? dict.forms.submitting : dict.forms.submitContact}</span>
      </button>
    </form>
  );
}
