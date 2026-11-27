import type { Locale } from '@/types';

export function WorldPresenceMap({ locale }: { locale: Locale }) {
  const labels = {
    europe: locale === 'ar' ? 'أوروبا' : locale === 'en' ? 'Europe' : 'Europe',
    asia: locale === 'ar' ? 'آسيا' : locale === 'en' ? 'Asia' : 'Asie',
    tunisia:
      locale === 'ar' ? 'تونس (المقر)' : locale === 'en' ? 'Tunisia (HQ)' : 'Tunisie (Siège)',
    guinea:
      locale === 'ar' ? 'غينيا (فرع)' : locale === 'en' ? 'Guinea (Branch)' : 'Guinée (Filiale)',
    africa: locale === 'ar' ? 'إفريقيا' : locale === 'en' ? 'Africa' : 'Afrique',
  };

  return (
    <div className="relative overflow-hidden rounded-brand border border-line bg-bg-alt p-6 shadow-brand">
      <div className="blueprint-light absolute inset-0" aria-hidden="true" />
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label="BEST Conseils — Tunisia, Guinea, Europe, Asia, Africa"
        className="relative h-auto w-full"
      >
        <defs>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EB2D2E" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#EB2D2E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Continents stylisés (géométrie propre pour lecture institutionnelle) */}
        <path
          d="M170 95 L230 70 L295 75 L340 55 L380 80 L365 115 L310 128 L250 135 L195 130 Z"
          fill="#DDE3F3"
          stroke="#B9C3E3"
          strokeWidth="1.5"
        />
        <path
          d="M365 75 L465 55 L560 75 L595 130 L565 190 L490 195 L430 165 L370 155 Z"
          fill="#DDE3F3"
          stroke="#B9C3E3"
          strokeWidth="1.5"
        />
        <path
          d="M165 170 L245 152 L325 162 L370 195 L385 255 L345 335 L295 370 L260 350 L235 280 L175 245 L145 205 Z"
          fill="#CBD5EE"
          stroke="#8FA0D4"
          strokeWidth="1.5"
        />

        {/* Arcs de coopération (Tunisie vers Guinée, Europe, Asie) */}
        <path
          d="M278 166 Q 210 190 172 224"
          fill="none"
          stroke="#EB2D2E"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
        <path
          d="M278 166 Q 268 125 262 102"
          fill="none"
          stroke="#303A96"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d="M278 166 Q 380 140 468 128"
          fill="none"
          stroke="#303A96"
          strokeWidth="2"
          strokeDasharray="5 4"
        />

        {/* Pôle Europe */}
        <circle cx="262" cy="102" r="6" fill="#303A96" />
        <text x="275" y="99" fill="#1B2366" fontSize="13" fontWeight="700">
          {labels.europe}
        </text>

        {/* Pôle Asie */}
        <circle cx="468" cy="128" r="6" fill="#303A96" />
        <text x="480" y="132" fill="#1B2366" fontSize="13" fontWeight="700">
          {labels.asia}
        </text>

        {/* Label Afrique */}
        <text x="285" y="285" fill="#474B9F" fontSize="14" fontWeight="700" opacity="0.8">
          {labels.africa}
        </text>

        {/* Siège Tunisie (Ariana) */}
        <circle cx="278" cy="166" r="20" fill="url(#nodeGlow)" />
        <circle cx="278" cy="166" r="8" fill="#EB2D2E" stroke="#FFFFFF" strokeWidth="2.5" />
        <rect x="292" y="150" width="128" height="28" rx="4" fill="#1B2366" />
        <text x="356" y="169" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
          {labels.tunisia}
        </text>

        {/* Filiale Guinée (Conakry) */}
        <circle cx="172" cy="224" r="18" fill="url(#nodeGlow)" />
        <circle cx="172" cy="224" r="7.5" fill="#C81E24" stroke="#FFFFFF" strokeWidth="2.5" />
        <rect x="34" y="210" width="124" height="28" rx="4" fill="#303A96" />
        <text x="96" y="229" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
          {labels.guinea}
        </text>
      </svg>
    </div>
  );
}
