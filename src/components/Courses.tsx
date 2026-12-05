import { useState } from 'react';
import type { CourseStrings } from '@/i18n';
import { Reveal } from '@/components/Reveal';

export function Courses({ t }: { t: CourseStrings }) {
  return (
    <section id="courses" className="py-24 sm:py-32">
      <div className="container-ed">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="text-ink-500 dark:text-ink-300">{t.subtitle}</p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((course, i) => (
            <Reveal key={i} delay={(i % 3) * 100}>
              <FlipCard
                front={course.name}
                backTitle={t.learned}
                backText={course.learned}
                hint={t.flipHint}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FlipCard({
  front,
  backTitle,
  backText,
  hint,
}: {
  front: string;
  backTitle: string;
  backText: string;
  hint: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      onClick={() => setFlipped((v) => !v)}
      aria-pressed={flipped}
      className="perspective block h-56 w-full text-left focus:outline-none"
    >
      <div
        className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-xl border border-ink-200 dark:border-ink-700 bg-cream-50 dark:bg-ink-800 p-6">
          <span className="font-serif text-2xl font-bold leading-tight">{front}</span>
          <span className="text-xs uppercase tracking-[0.2em] text-ink-400 dark:text-ink-300">
            {hint} ↻
          </span>
        </div>
        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-xl border-2 border-accent-500 bg-accent-500 p-6 text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-accent-100">{backTitle}</p>
          <p className="font-sans text-base leading-relaxed">{backText}</p>
        </div>
      </div>
    </button>
  );
}
