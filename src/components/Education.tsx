import type { EducationStrings } from '@/i18n';
import { localImages } from '@/data/images';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { useInView } from '@/hooks';

export function Education({ t }: { t: EducationStrings }) {
  const { ref, inView } = useInView<HTMLDivElement>();

  const items = [
    {
      name: t.lyceumName,
      degree: t.lyceumDegree,
      period: t.lyceumPeriod,
      desc: t.lyceumDesc,
      img: null as string | null,
      alt: '',
    },
    {
      name: t.kbtuName,
      degree: t.kbtuDegree,
      period: t.kbtuPeriod,
      desc: t.kbtuDesc,
      img: localImages.kbtu,
      alt: t.altKbtu,
    },
  ];

  return (
    <section id="education" className="py-24 sm:py-32 bg-cream-50 dark:bg-ink-800/30">
      <div className="container-ed">
        <Reveal className="mb-16 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title">{t.title}</h2>
        </Reveal>

        <div ref={ref} className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-px bg-ink-200 dark:bg-ink-700 sm:left-1/2 sm:-translate-x-1/2">
            <div
              className={`h-full w-full origin-top bg-accent-500 transition-transform duration-[1600ms] ease-out ${
                inView ? 'scale-y-100' : 'scale-y-0'
              }`}
            />
          </div>

          <ul className="space-y-12">
            {items.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal as="li" key={i} delay={i * 200}>
                  <div
                    className={`relative flex flex-col gap-4 pl-12 sm:pl-0 ${
                      left ? 'sm:flex-row' : 'sm:flex-row-reverse'
                    }`}
                  >
                    {/* Dot */}
                    <span className="absolute left-4 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-accent-500 ring-4 ring-cream-50 dark:ring-ink-900 sm:left-1/2" />

                    {/* Photo (KBTU only; Lyceum entry is text-only) */}
                    {item.img && (
                      <div className="sm:w-1/2">
                        <div
                          className={`overflow-hidden rounded-xl shadow-md aspect-[4/3] ${
                            left ? 'sm:pr-8' : 'sm:pl-8'
                          }`}
                        >
                          <SmartImage
                            src={item.img}
                            alt={item.alt}
                            caption={item.name}
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                        </div>
                      </div>
                    )}

                    {/* Text */}
                    <div className="sm:w-1/2">
                      <div className={left ? 'sm:pr-8 sm:text-right' : 'sm:pl-8'}>
                        <p className="font-sans text-sm font-semibold text-accent-500">
                          {item.period}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-bold">{item.name}</h3>
                        <p className="mt-1 text-sm uppercase tracking-wider text-ink-400 dark:text-ink-300">
                          {item.degree}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-200">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
