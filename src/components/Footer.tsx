import type { FooterStrings } from '@/i18n';
import { unsplashCredits } from '@/data/images';

export function Footer({ t }: { t: FooterStrings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-200 dark:border-ink-700 bg-cream-100 dark:bg-ink-900">
      <div className="container-ed py-12">
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2 font-serif text-xl font-extrabold">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-ink-800 text-cream-50 dark:bg-cream-100 dark:text-ink-900">
                A
              </span>
              Adina Ospanbayeva
            </div>
            <p className="mt-4 text-sm text-ink-500 dark:text-ink-300">
              © {year} Adina Ospanbayeva. {t.rights}.
            </p>
            <p className="mt-2 text-sm text-ink-400 dark:text-ink-400">{t.builtWith}</p>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-ink-400 dark:text-ink-300">
              {t.creditsTitle}
            </p>
            <p className="text-sm leading-relaxed text-ink-500 dark:text-ink-300">
              {t.creditsNote}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              {unsplashCredits.map((img, i) => (
                <li key={i}>
                  <a
                    href={img.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-500 dark:text-ink-300 underline-offset-2 hover:text-accent-500 hover:underline"
                  >
                    {img.sectionKey === 'hobbies' ? t.sectionHobbies : t.sectionFuture} #{i + 1}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
