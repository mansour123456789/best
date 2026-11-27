import Link from 'next/link';
import localFont from 'next/font/local';

const manrope = localFont({
  src: './fonts/manrope-latin.woff2',
  weight: '600 800',
  variable: '--font-manrope',
  display: 'swap',
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 700',
  variable: '--font-inter',
  display: 'swap',
});

export default function RootNotFound() {
  return (
    <html lang="fr" className={`${manrope.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col items-center justify-center bg-bg-alt px-6 text-center font-body text-ink">
        <p className="font-mono text-sm font-bold uppercase tracking-widest text-brand-red-cta">
          Erreur 404
        </p>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-brand-navy sm:text-4xl">
          Page introuvable
        </h1>
        <p className="mt-3 max-w-md text-muted">
          La page demandée n&apos;existe pas ou a été déplacée vers notre nouvelle architecture.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-11 items-center rounded-brand bg-brand-red-cta px-6 text-sm font-semibold text-white hover:bg-brand-red-hover"
        >
          Retour à l&apos;accueil
        </Link>
      </body>
    </html>
  );
}
