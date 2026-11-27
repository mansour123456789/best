interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'start' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'start',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p
        className={`font-heading text-xs font-bold uppercase tracking-[0.14em] ${
          dark ? 'text-brand-red-light' : 'text-brand-red-cta'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2.5 font-heading text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl ${
          dark ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-3.5 h-1 w-14 rounded-sm bg-brand-red ${isCenter ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-slate-200' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
