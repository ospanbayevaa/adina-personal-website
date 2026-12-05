import { Check, X } from 'lucide-react';
import type { MeNotMeStrings } from '@/i18n';
import { Reveal } from '@/components/Reveal';

export function MeNotMe({ t }: { t: MeNotMeStrings }) {
  return (
    <section id="meNotMe" className="py-24 sm:py-32">
      <div className="container-ed">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title">{t.title}</h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Me */}
          <Reveal>
            <div className="rounded-2xl border-2 border-accent-500 bg-accent-50 dark:bg-accent-900/20 p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-500 text-white">
                  <Check size={20} />
                </span>
                <h3 className="font-serif text-2xl font-bold text-accent-600 dark:text-accent-300">
                  {t.me}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {t.meItems.map((item, i) => (
                  <li
                    key={i}
                    className="rounded-full bg-cream-100 dark:bg-ink-800 px-4 py-2 text-sm font-medium text-ink-700 dark:text-cream-100"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Not me */}
          <Reveal delay={150}>
            <div className="rounded-2xl border border-ink-200 dark:border-ink-700 bg-cream-50 dark:bg-ink-800/50 p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-300 text-ink-700 dark:bg-ink-700 dark:text-ink-200">
                  <X size={20} />
                </span>
                <h3 className="font-serif text-2xl font-bold text-ink-500 dark:text-ink-300">
                  {t.notMe}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {t.notMeItems.map((item, i) => (
                  <li
                    key={i}
                    className="rounded-full bg-ink-100 dark:bg-ink-900 px-4 py-2 text-sm font-medium text-ink-500 dark:text-ink-300 line-through decoration-ink-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
