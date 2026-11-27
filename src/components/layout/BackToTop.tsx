'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop({ label }: { label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      className="no-print fixed bottom-20 end-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-brand-navy shadow-brand transition-colors hover:bg-brand-navy hover:text-white lg:bottom-6"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
