'use client';

import { useState } from 'react';
import { canarina } from '@/lib/fonts';
import { HighlightedText } from './HighlightedText';

type Faq = { question: string; answer: string };

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function FaqItem({ faq }: { faq: Faq }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 dark:border-gray-800 last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        aria-expanded={open}
      >
        <span>{faq.question}</span>
        <ChevronIcon open={open} />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${open ? 'max-h-96 pb-4' : 'max-h-0'}`}
      >
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}

type Props = {
  faqs: Faq[];
  title: string;
  /** Words in `title` to color green — defaults to none. */
  keywords?: string[];
};

export function FaqSection({ faqs, title, keywords = [] }: Props) {
  return (
    <section id="faq" className="max-w-3xl mx-auto px-4 py-16">
      <h2 className={`${canarina.className} text-2xl text-gray-900 dark:text-gray-100 mb-8 text-center`}>
        <HighlightedText text={title} keywords={keywords} />
      </h2>
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800 px-6">
        {faqs.map((faq, i) => (
          <FaqItem key={i} faq={faq} />
        ))}
      </div>
    </section>
  );
}
