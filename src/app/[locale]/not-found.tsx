import Link from 'next/link';

export default function LocaleNotFound() {
  return (
    <section className="mx-auto max-w-container px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm font-bold uppercase tracking-widest text-brand-red-cta">
        404
      </p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold text-brand-navy sm:text-4xl">
        Page introuvable / Page not found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-muted">
        La ressource demandée n&apos;est pas disponible à cette adresse.
      </p>
      <div className="mt-7 flex justify-center gap-4">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-brand bg-brand-red-cta px-6 text-sm font-semibold text-white hover:bg-brand-red-hover"
        >
          Accueil
        </Link>
        <Link
          href="/expertises"
          className="inline-flex h-11 items-center rounded-brand border-2 border-brand-blue px-6 text-sm font-semibold text-brand-blue hover:bg-brand-blue hover:text-white"
        >
          Expertises
        </Link>
      </div>
    </section>
  );
}
