'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export interface AccordionItem {
  question: string;
  answer: string;
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-4">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 py-1 text-start font-heading text-base font-bold text-brand-navy transition-colors hover:text-brand-blue sm:text-lg"
            >
              <span>{item.question}</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-brand bg-brand-blue-soft text-brand-red-cta">
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {isOpen ? (
              <div className="pt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
