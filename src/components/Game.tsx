import { useState } from 'react';
import { RotateCcw, Eye } from 'lucide-react';
import type { GameStrings } from '@/i18n';
import { Reveal } from '@/components/Reveal';

export function Game({ t }: { t: GameStrings }) {
  const [revealed, setRevealed] = useState(false);

  const reset = () => setRevealed(false);

  return (
    <section id="game" className="py-24 sm:py-32 bg-cream-50 dark:bg-ink-800/30">
      <div className="container-ed max-w-2xl">
        <Reveal className="mb-10 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="text-ink-500 dark:text-ink-300">{t.subtitle}</p>
        </Reveal>

        <Reveal>
          <ul className="space-y-4">
            {t.statements.map((stmt, i) => (
              <li
                key={i}
                className={`flex items-center justify-between rounded-xl border p-5 transition-all ${
                  revealed
                    ? stmt.isLie
                      ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/20'
                      : 'border-green-400 bg-green-50 dark:bg-green-900/15'
                    : 'border-ink-200 dark:border-ink-700 bg-cream-100 dark:bg-ink-900'
                }`}
              >
                <p className="font-sans text-base sm:text-lg">{stmt.text}</p>
                {revealed && (
                  <span
                    className={`ml-4 shrink-0 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                      stmt.isLie
                        ? 'bg-accent-500 text-white'
                        : 'bg-green-500 text-white'
                    }`}
                  >
                    {stmt.isLie ? t.lieLabel : t.truthLabel}
                  </span>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-8 text-center">
            {!revealed ? (
              <p className="text-sm italic text-ink-400 dark:text-ink-300">{t.guessHint}</p>
            ) : (
              <p className="mx-auto max-w-md rounded-xl border border-accent-300 bg-accent-50 px-5 py-4 font-serif text-lg font-bold text-accent-600 dark:border-accent-700 dark:bg-accent-900/20 dark:text-accent-300">
                {t.afterGuess}
              </p>
            )}
            {!revealed ? (
              <button
                onClick={() => setRevealed(true)}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink-800 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-accent-500 dark:bg-cream-100 dark:text-ink-900 dark:hover:bg-accent-500 dark:hover:text-white"
              >
                <Eye size={16} />
                {t.reveal}
              </button>
            ) : (
              <button
                onClick={reset}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink-300 dark:border-ink-600 px-6 py-3 text-sm font-semibold text-ink-600 dark:text-cream-200 transition-colors hover:border-accent-500 hover:text-accent-500"
              >
                <RotateCcw size={16} />
                {t.playAgain}
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
