import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { HeroStrings, Lang } from '@/i18n';
import { usePrefersReducedMotion } from '@/hooks';
import { heroCollage } from '@/data/images';

export function Hero({ t, lang }: { t: HeroStrings; lang: Lang }) {
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [collageIdx, setCollageIdx] = useState(0);
  const reduced = usePrefersReducedMotion();
  const taglines = t.taglines;

  // rotate taglines without an interval when reduced motion is on
  const nextTagline = () => setTaglineIdx((i: number) => (i + 1) % taglines.length);

  useTaglineRotation(!reduced, taglines.length, setTaglineIdx);
  useCollageRotation(!reduced, heroCollage.length, setCollageIdx);

  const scrollToEducation = () =>
    document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-grid pt-16">
      {/* Photo collage backdrop: slow cross-fade, or one static photo with reduced motion */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {(reduced ? [heroCollage[0]] : heroCollage).map((url, i) => (
          <img
            key={url + i}
            src={url}
            alt=""
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[3000ms] ease-in-out ${
              i === collageIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-cream-50/85 dark:bg-ink-900/85" />
      </div>
      <div className="container-ed flex min-h-screen flex-col justify-center py-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Monogram */}
          <div className="mb-8 grid h-28 w-28 place-items-center rounded-2xl bg-ink-800 shadow-xl dark:bg-cream-100 sm:h-32 sm:w-32">
            <span
              role="img"
              aria-label={t.monogramAlt}
              className="font-serif text-6xl font-extrabold text-cream-50 dark:text-ink-900 sm:text-7xl"
            >
              A
            </span>
          </div>

          <p className="eyebrow mb-5 animate-fade-in">{t.eyebrow}</p>
          <h1 className="section-title text-5xl sm:text-7xl md:text-8xl">{t.name}</h1>
          {lang === 'zh' && (
            <p className="mt-3 text-xl font-medium text-ink-500 dark:text-ink-300 sm:text-2xl">
              阿迪娜·奥斯潘巴耶娃
            </p>
          )}
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600 dark:text-ink-200 sm:text-xl">
            {t.intro}
          </p>

          {/* Rotating tagline */}
          <div className="mt-6 h-9 overflow-hidden">
            <p
              key={taglineIdx}
              className="animate-fade-up font-sans text-base text-accent-500 sm:text-lg"
            >
              {taglines[taglineIdx]}
            </p>
          </div>

          {!reduced && (
            <button
              onClick={nextTagline}
              className="mt-1 text-xs text-ink-300 underline-offset-2 hover:text-accent-500 hover:underline"
            >
              ↻
            </button>
          )}
        </div>

        {/* Scroll cue */}
        <button
          onClick={scrollToEducation}
          className="mx-auto mt-14 flex flex-col items-center gap-2 text-ink-400 transition-colors hover:text-accent-500 dark:text-ink-300"
          aria-label={t.scroll}
        >
          <span className="text-xs uppercase tracking-[0.2em]">{t.scroll}</span>
          <ChevronDown size={20} className="animate-scroll-bob" />
        </button>
      </div>
    </section>
  );
}

function useTaglineRotation(
  enabled: boolean,
  length: number,
  setIdx: React.Dispatch<React.SetStateAction<number>>
) {
  useEffect(() => {
    if (!enabled || length === 0) return;
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % length);
    }, 2800);
    return () => clearInterval(id);
  }, [enabled, length, setIdx]);
}

function useCollageRotation(
  enabled: boolean,
  length: number,
  setIdx: React.Dispatch<React.SetStateAction<number>>
) {
  useEffect(() => {
    if (!enabled || length === 0) return;
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % length);
    }, 6000);
    return () => clearInterval(id);
  }, [enabled, length, setIdx]);
}
