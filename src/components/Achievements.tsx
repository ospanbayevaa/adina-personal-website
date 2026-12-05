import { Award, Activity } from 'lucide-react';
import type { AchievementStrings } from '@/i18n';
import { Reveal } from '@/components/Reveal';

export function Achievements({ t }: { t: AchievementStrings }) {
  return (
    <section id="achievements" className="py-24 sm:py-32">
      <div className="container-ed">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="text-ink-500 dark:text-ink-300">{t.subtitle}</p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {t.items.map((item, i) => {
            const isAward = item.type.toLowerCase().includes('achievement') || i === 0;
            return (
              <Reveal key={i} delay={i * 150}>
                <article className="group flex h-full flex-col rounded-2xl border border-ink-200 dark:border-ink-700 bg-cream-50 dark:bg-ink-800/50 p-7 transition-all hover:border-accent-400 hover:shadow-lg">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-accent-50 text-accent-500 dark:bg-accent-900/30 dark:text-accent-300">
                      {isAward ? <Award size={22} /> : <Activity size={22} />}
                    </span>
                    <span className="rounded-full border border-ink-200 dark:border-ink-700 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-300">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold leading-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-200">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
