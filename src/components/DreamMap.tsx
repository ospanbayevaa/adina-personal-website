import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { FutureStrings } from '@/i18n';
import { bucketImages } from '@/data/images';
import { SmartImage } from '@/components/SmartImage';
import { usePrefersReducedMotion } from '@/hooks';

// Hand-drawn stylised continent shapes in a 1000x500 equirectangular frame.
const CONTINENTS = [
  // North America
  'M85,105 Q140,70 210,85 Q280,95 300,130 Q310,160 285,180 Q300,200 280,225 Q260,260 235,285 Q215,300 200,275 Q180,250 150,235 Q110,215 95,180 Q75,140 85,105 Z',
  // South America
  'M235,300 Q265,290 280,315 Q295,345 285,385 Q275,425 255,450 Q240,465 230,440 Q218,405 215,370 Q212,330 235,300 Z',
  // Europe
  'M470,95 Q510,80 545,95 Q560,110 545,125 Q555,140 535,150 Q505,160 480,150 Q455,140 455,120 Q458,102 470,95 Z',
  // Africa
  'M470,170 Q510,155 545,175 Q570,195 565,230 Q560,270 540,305 Q522,335 505,315 Q490,290 475,260 Q460,215 470,170 Z',
  // Asia
  'M560,85 Q640,60 730,80 Q820,95 870,130 Q895,155 870,180 Q840,205 800,215 Q760,225 730,210 Q700,230 670,215 Q640,200 615,185 Q585,165 570,140 Q555,110 560,85 Z',
  // SE Asia / Indonesia
  'M740,235 Q775,230 800,245 Q815,258 798,268 Q772,278 750,268 Q733,258 740,235 Z',
   // Australia
  'M790,320 Q830,305 865,325 Q890,345 880,375 Q865,400 830,405 Q795,408 780,385 Q770,350 790,320 Z',
  // Mauritius (small island)
  'M582,296 Q590,288 598,294 Q600,303 590,306 Q580,304 582,296 Z',
];

// Pin positions (x, y in the 1000x500 frame) matching bucket item indexes.
// Mapped against a real equirectangular projection: x = (lon + 180) / 360 * 1000,
// y = (90 - lat) / 180 * 500.
// 0 London (51.5N, 0.1W), 2 Kilimanjaro (3S, 37.3E), 3 Norway/Oslo (60N, 10.7E),
// 4 Mauritius (20.3S, 57.5E), 5 Tibet/Lhasa (29.6N, 91.1E), 6 Bali (8.4S, 115.2E),
// 7 Great Wall near Beijing (40.4N, 116.5E)
// Pin positions placed inside the hand-drawn continent shapes above (1000x500 frame).
const PIN_POS: Record<number, { x: number; y: number }> = {
  0: { x: 474, y: 122 }, // London – west of Europe
  1: { x: 500, y: 205 }, // Africa safari – centre of Africa
  2: { x: 538, y: 250 }, // Kilimanjaro – east Africa
  3: { x: 522, y: 102 }, // Norway – north of Europe
  4: { x: 590, y: 298 }, // Mauritius – island east of Africa
  5: { x: 712, y: 165 }, // Tibet – south-central Asia
  6: { x: 772, y: 254 }, // Bali – Indonesia shape
  7: { x: 805, y: 132 }, // Great Wall – north-east Asia
};

interface DreamMapProps {
  t: FutureStrings;
}

export function DreamMap({ t }: DreamMapProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIdx(null);
    };
    document.addEventListener('keydown', onKey);
    dialogRef.current?.querySelector('button')?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [openIdx]);

  if (openIdx === null) {
    return (
      <div className="relative mb-12 overflow-hidden rounded-2xl border border-ink-200 dark:border-ink-700 bg-cream-50 dark:bg-ink-800/40 p-4 sm:p-6">
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink-400 dark:text-ink-300">
          {t.mapTitle}
        </p>
        <div className="relative">
        <svg
          viewBox="0 0 1000 500"
          className="h-auto w-full"
          role="group"
          aria-label={t.mapTitle}
        >
          {CONTINENTS.map((d, i) => (
            <path
              key={i}
              d={d}
              className="fill-ink-200/70 dark:fill-ink-700/70"
              stroke="none"
            />
          ))}
        </svg>
        {/* Clickable pins as accessible buttons, with centred pulse ring and hover/focus tooltip */}
        {Object.entries(PIN_POS).map(([idxStr, pos]) => {
          const idx = Number(idxStr);
          const label = t.items[idx].title;
          return (
            <button
              key={idx}
              onClick={() => setOpenIdx(idx)}
              aria-label={`${t.pinAria}${label}`}
              className="group/pin absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-3"
              style={{ left: `${(pos.x / 1000) * 100}%`, top: `${(pos.y / 500) * 100}%` }}
            >
              <span className="relative grid place-items-center">
                {!reduced && (
                  <span
                    className="absolute h-7 w-7 rounded-full bg-accent-400/30 animate-ping"
                    aria-hidden="true"
                  />
                )}
                <span className="relative block h-3 w-3 rounded-full bg-accent-500 ring-4 ring-accent-400/30 transition-transform group-hover/pin:scale-150" />
                <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink-900 px-2.5 py-1 text-xs font-semibold text-cream-50 opacity-0 transition-opacity group-hover/pin:opacity-100 group-focus-within/pin:opacity-100 group-focus/pin:opacity-100">
                  {label}
                </span>
              </span>
            </button>
                 );
        })}
        </div>
      </div>
    );
  }

  const item = t.items[openIdx];
  const img = bucketImages[openIdx];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="relative mb-12 overflow-hidden rounded-2xl border border-accent-400 dark:border-accent-600"
    >
      <button
        onClick={() => setOpenIdx(null)}
        aria-label={t.closeCard}
        className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink-900/60 text-cream-50 backdrop-blur transition-colors hover:bg-ink-900/80"
      >
        <X size={18} />
      </button>
      <SmartImage
        src={img?.url ?? ''}
        alt={t.alts[openIdx]}
        caption={item.title}
        className="aspect-[21/9] w-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/90 via-ink-900/50 to-transparent p-6">
        <span className="mb-2 inline-block rounded-full bg-accent-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          {t.dreamBadge}
        </span>
        <h3 className="font-serif text-3xl font-bold text-cream-50">{item.title}</h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream-100/90">
          {item.description}
        </p>
      </div>
    </div>
  );
}
