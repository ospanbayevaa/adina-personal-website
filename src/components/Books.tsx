import { useEffect, useRef, useState } from 'react';
import type { BooksStrings } from '@/i18n';
import { Reveal } from '@/components/Reveal';
import { usePrefersReducedMotion } from '@/hooks';

// Muted spine colours (no purple hues), tuned for light and dark mode.
const SPINES = [
  'bg-[#2e5339] text-cream-50 border-[#24402d]', // deep green
  'bg-[#7a2e35] text-cream-50 border-[#5e2126]', // burgundy
  'bg-[#1f3a5f] text-cream-50 border-[#162b47]', // navy
];

export function Books({ t }: { t: BooksStrings }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIdx(null);
    };
    document.addEventListener('keydown', onKey);
    cardRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [openIdx]);

  return (
    <section id="books" className="py-24 sm:py-32">
      <div className="container-ed max-w-3xl">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="text-ink-500 dark:text-ink-300">{t.subtitle}</p>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex items-end justify-center gap-4 px-2 sm:gap-6" role="group">
            {t.items.map((book, i) => (
              <button
                key={i}
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                aria-expanded={openIdx === i}
                aria-label={`${book.label} — ${book.title}, ${book.author}`}
                className={`group relative flex h-44 w-16 flex-col items-center justify-between rounded-md border px-1 py-3 shadow-md transition-transform duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 sm:h-52 sm:w-20 ${
                  SPINES[i % SPINES.length]
                } ${!reduced ? 'hover:-translate-y-2 focus-visible:-translate-y-2' : ''} ${
                  openIdx === i ? '-translate-y-2' : ''
                }`}
              >
                <span className="writing-vertical text-[11px] font-semibold leading-tight sm:text-xs">
                  {book.title}
                </span>
                <span className="text-[10px] opacity-80 sm:text-[11px]">{book.author}</span>
              </button>
            ))}
          </div>
          {/* Shelf board */}
          <div className="mx-auto mt-0 h-2 w-full max-w-sm rounded bg-ink-300 dark:bg-ink-600" />
        </Reveal>

        {/* Detail card under the shelf */}
        {openIdx !== null && (
          <div
            ref={cardRef}
            tabIndex={-1}
            className="mx-auto mt-8 max-w-md rounded-2xl border border-ink-200 dark:border-ink-700 bg-cream-50 dark:bg-ink-800/40 p-6 text-center animate-fade-in focus:outline-none"
          >
            <p className="eyebrow mb-2">{t.items[openIdx].label}</p>
            <h3 className="font-serif text-xl font-bold">{t.items[openIdx].title}</h3>
            <p className="mt-1 text-sm font-medium text-ink-500 dark:text-ink-300">
              {t.items[openIdx].author}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-200">
              {t.items[openIdx].note}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
