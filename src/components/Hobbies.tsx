import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { HobbyStrings } from '@/i18n';
import { hobbyImages } from '@/data/images';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';

export function Hobbies({ t }: { t: HobbyStrings }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  return (
    <section id="hobbies" className="py-24 sm:py-32 bg-cream-50 dark:bg-ink-800/30">
      <div className="container-ed">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="section-title mb-4">{t.title}</h2>
          <p className="text-ink-500 dark:text-ink-300">{t.subtitle}</p>
        </Reveal>

        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {t.items.map((item, i) => {
            const img = hobbyImages[i];
            if (!img) return null;
            return (
              <Reveal key={i} delay={(i % 4) * 80}>
                <button
                  onClick={() => setLightbox(i)}
                  className="group relative block w-full overflow-hidden rounded-xl shadow-md"
                  aria-label={item.caption}
                >
                  <SmartImage
                    src={img.url}
                    alt={item.alt}
                    caption={item.caption}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 flex items-end bg-gradient-to-t from-ink-900/80 via-ink-900/0 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="font-serif text-lg font-bold text-cream-50">
                      {item.caption}
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-900/90 p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label={t.closeLightbox}
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full text-cream-100 hover:bg-ink-700 transition-colors"
          >
            <X size={24} />
          </button>
          <figure className="max-h-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <SmartImage
              src={hobbyImages[lightbox].url}
              alt={t.items[lightbox].alt}
              caption={t.items[lightbox].caption}
              className="max-h-[80vh] w-full rounded-xl object-contain"
            />
            <figcaption className="mt-4 text-center">
              <p className="font-serif text-xl font-bold text-cream-50">
                {t.items[lightbox].caption}
              </p>
              <p className="mt-1 text-sm text-ink-300">Unsplash</p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
