import type { NowStrings } from '@/i18n';
import { Reveal } from '@/components/Reveal';

export function Now({ t }: { t: NowStrings }) {
  return (
    <section id="now" className="py-16 sm:py-20">
      <div className="container-ed max-w-3xl">
        <Reveal>
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-8 text-3xl sm:text-4xl md:text-5xl">{t.title}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {t.items.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl border border-ink-200 dark:border-ink-700 bg-cream-50 dark:bg-ink-800/40 px-5 py-4"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent-500" />
                <span className="text-sm leading-relaxed text-ink-700 dark:text-cream-200 sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
