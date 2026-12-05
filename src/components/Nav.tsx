import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, Search, TerminalSquare } from 'lucide-react';
import { LANGS, LANG_LABELS, type Lang, type NavStrings } from '@/i18n';

interface NavProps {
  t: NavStrings;
  lang: Lang;
  setLang: (l: Lang) => void;
  isDark: boolean;
  toggleDark: () => void;
  openPalette: () => void;
  openTerminal: () => void;
  terminalLabel: string;
}

const SECTIONS = [
  'home',
  'now',
  'education',
  'courses',
  'projects',
  'achievements',
  'languages',
  'hobbies',
  'game',
  'future',
  'contact',
] as const;

export function Nav({ t, lang, setLang, isDark, toggleDark, openPalette, openTerminal, terminalLabel }: NavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // track active section
      let current = 'home';
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = SECTIONS.filter((s) => s !== 'home').map((id) => ({
    id,
    label: t[id as keyof NavStrings] as string,
  }));


  const handleNav = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-100/90 dark:bg-ink-900/90 backdrop-blur-md border-b border-ink-200/60 dark:border-ink-700/60'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-ed flex h-16 items-center justify-between gap-4">
        {/* Monogram */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 font-serif text-xl font-extrabold tracking-tight"
          aria-label={t.home}
        >
          <span className="grid h-9 w-9 place-items-center rounded-md bg-ink-800 text-cream-50 dark:bg-cream-100 dark:text-ink-900">
            A
          </span>
          <span className="hidden sm:inline">Adina</span>
        </button>

        {/* Desktop links: full nav only at 1280px and up */}
        <ul className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNav(item.id)}
                className={`whitespace-nowrap px-2.5 py-2 text-sm transition-colors hover:text-accent-500 ${
                  active === item.id ? 'text-accent-500' : 'text-ink-600 dark:text-ink-200'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Search / palette trigger */}
          <button
            onClick={openPalette}
            aria-label={t.openSearch}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 dark:border-ink-700 text-ink-700 dark:text-cream-200 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            <Search size={16} />
          </button>

          {/* Terminal trigger */}
          <button
            onClick={openTerminal}
            aria-label={terminalLabel}
            className="hidden sm:grid h-9 w-9 place-items-center rounded-full border border-ink-200 dark:border-ink-700 text-ink-700 dark:text-cream-200 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            <TerminalSquare size={16} />
          </button>

          {/* Language switcher */}
          <div className="flex items-center gap-0.5 whitespace-nowrap rounded-full border border-ink-200 dark:border-ink-700 p-0.5">
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                aria-label={`${t.langLabel}: ${LANG_LABELS[l]}`}
                className={`whitespace-nowrap px-2 py-1 text-xs font-semibold rounded-full transition-all ${
                  lang === l
                    ? 'bg-ink-800 text-cream-50 dark:bg-cream-100 dark:text-ink-900'
                    : 'text-ink-500 dark:text-ink-300 hover:text-ink-800 dark:hover:text-cream-100'
                }`}
              >
                {LANG_LABELS[l]}
              </button>
            ))}
          </div>

          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            aria-label={isDark ? t.toggleLight : t.toggleDark}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 dark:border-ink-700 text-ink-700 dark:text-cream-200 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.closeMenu : t.menu}
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 dark:border-ink-700 text-ink-700 dark:text-cream-200 xl:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile / below-1280px menu */}
      {open && (
        <div className="xl:hidden bg-cream-100 dark:bg-ink-900 border-t border-ink-200 dark:border-ink-700">
          <ul className="container-ed flex flex-col py-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNav(item.id)}
                  className="block w-full py-3 text-left text-base border-b border-ink-100 dark:border-ink-800 text-ink-700 dark:text-cream-200"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
