import type { FutureStrings } from '@/i18n';
import { bucketImages } from '@/data/images';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { DreamMap } from '@/components/DreamMap';

export function BucketList({ t }: { t: FutureStrings }) {
  return (
    <section id="future" className="py-24 sm:py-32">
      <div className="container-ed">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="text-ink-500 dark:text-ink-300">{t.subtitle}</p>
        </Reveal>

        <Reveal>
          <DreamMap t={t} />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, i) => {
            const img = bucketImages[i];
            return (
              <Reveal key={i} delay={(i % 4) * 100}>
                <article className="group relative h-full overflow-hidden rounded-2xl shadow-md">
                  <SmartImage
                    src={img?.url ?? ''}
                    alt={t.alts[i]}
                    caption={item.title}
                    className="aspect-[3/4] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    {t.dreamBadge}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/90 via-ink-900/40 to-transparent p-5">
                    <h3 className="font-serif text-2xl font-bold text-cream-50">{item.title}</h3>
                    <p className="mt-1 text-sm leading-snug text-cream-100/90">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
