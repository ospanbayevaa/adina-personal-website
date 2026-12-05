import type { LanguageSectionStrings } from '@/i18n';
import { Reveal } from '@/components/Reveal';
import { useInView } from '@/hooks';

export function Languages({ t }: { t: LanguageSectionStrings }) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="languages" className="py-24 sm:py-32">
      <div className="container-ed max-w-3xl">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="text-ink-500 dark:text-ink-300">{t.subtitle}</p>
        </Reveal>

        <div ref={ref} className="space-y-6">
          {t.items.map((item, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="flex items-center gap-4">
                <span className="w-28 shrink-0 font-serif text-lg font-bold leading-tight sm:w-36 sm:text-xl">
                  {item.name}
                </span>
                <div className="flex-1">
                  <div className="h-2.5 overflow-hidden rounded-full bg-ink-100 dark:bg-ink-700">
                    <div
                      className="h-full rounded-full bg-accent-500 transition-[width] duration-1000 ease-out"
                      style={{ width: inView ? `${item.percent}%` : '0%' }}
                    />
                  </div>
                </div>
                <span className="w-20 shrink-0 text-right text-xs font-semibold uppercase tracking-wider text-ink-400 dark:text-ink-300 sm:text-sm sm:w-28">
                  {item.level}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
