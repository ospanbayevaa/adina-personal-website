import { ExternalLink } from 'lucide-react';
import type { ProjectStrings } from '@/i18n';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { localImages } from '@/data/images';

const PROJECT_URLS = [
  'https://smart-campus-room-av-aerp.bolt.host',
  'https://student-expense-trac-wvel.bolt.host',
];

const PROJECT_IMAGES = [localImages.smartCampus, localImages.expenseTracker];

const PROJECT_ALTS = ['altProject1', 'altProject2'] as const;

export function Projects({ t }: { t: ProjectStrings }) {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-cream-50 dark:bg-ink-800/30">
      <div className="container-ed">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="text-ink-500 dark:text-ink-300">{t.subtitle}</p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {t.items.map((project, i) => (
            <Reveal key={i} delay={i * 150}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-200 dark:border-ink-700 bg-cream-100 dark:bg-ink-900 transition-shadow hover:shadow-xl">
                <div className="overflow-hidden aspect-[16/10]">
                  <SmartImage
                    src={PROJECT_IMAGES[i]}
                    alt={t[PROJECT_ALTS[i]]}
                    caption={project.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-3 inline-flex w-fit rounded-full bg-accent-50 dark:bg-accent-900/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-300">
                    {project.tag}
                  </span>
                  <h3 className="font-serif text-2xl font-bold leading-tight">{project.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-200">
                    {project.description}
                  </p>
                  <a
                    href={PROJECT_URLS[i]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 w-fit rounded-full bg-ink-800 px-5 py-2.5 text-sm font-semibold text-cream-50 transition-colors hover:bg-accent-500 dark:bg-cream-100 dark:text-ink-900 dark:hover:bg-accent-500 dark:hover:text-white"
                  >
                    {t.liveDemo}
                    <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
