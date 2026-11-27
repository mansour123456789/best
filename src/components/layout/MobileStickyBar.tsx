import Link from 'next/link';
import { FileText, MessageCircle, Phone } from 'lucide-react';
import type { Locale } from '@/types';
import { localePath } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { COMPANY_INFO } from '@/data/company';

export function MobileStickyBar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-brand-lg lg:hidden">
      <a
        href={COMPANY_INFO.contact.phoneHref}
        className="flex min-h-[56px] items-center justify-center gap-1.5 whitespace-nowrap px-1 text-xs font-bold text-brand-navy"
      >
        <Phone className="h-4 w-4 shrink-0 text-brand-blue" />
        <span>{dict.common.call}</span>
      </a>
      <a
        href={COMPANY_INFO.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[56px] items-center justify-center gap-1.5 whitespace-nowrap border-x border-line px-1 text-xs font-bold text-brand-navy"
      >
        <MessageCircle className="h-4 w-4 shrink-0 text-emerald-600" />
        <span>{dict.common.whatsapp}</span>
      </a>
      <Link
        href={localePath(locale, '/contact/demande-d-offre')}
        className="flex min-h-[56px] items-center justify-center gap-1.5 whitespace-nowrap bg-brand-red-cta px-1 text-xs font-bold text-white"
      >
        <FileText className="h-4 w-4 shrink-0" />
        <span>{dict.common.proposalShort}</span>
      </Link>
    </div>
  );
}
