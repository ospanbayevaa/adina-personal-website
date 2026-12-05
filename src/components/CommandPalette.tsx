import { useCallback, useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Lang, PaletteStrings, NavStrings } from '@/i18n';
import { LANGS, LANG_LABELS, getStrings } from '@/i18n';

export interface PaletteAction {
  id: string;
  label: string;
  group: 'sections' | 'actions';
  run: () => void;
}

interface CommandPaletteProps {
  t: PaletteStrings;
  nav: NavStrings;
  lang: Lang;
  setLang: (l: Lang) => void;
  isDark: boolean;
  toggleDark: () => void;
  copyEmail: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
}

const SECTION_IDS = [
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
  'books',
  'contact',
] as const;

// Section ids whose label does not come from the nav (navBooks is translated separately).
const EXTRA_SECTION_LABELS: Partial<Record<(typeof SECTION_IDS)[number], (t: ReturnType<typeof getStrings>) => string>> = {
  books: (t) => t.books.title,
};

export function CommandPalette({
  t,
  nav,
  lang,
  setLang,
  isDark,
  toggleDark,
  copyEmail,
  open,
  setOpen,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const strings = getStrings(lang);

  const actions: PaletteAction[] = [
    ...SECTION_IDS.map((id) => ({
      id: `section-${id}`,
      label: EXTRA_SECTION_LABELS[id as keyof typeof EXTRA_SECTION_LABELS]
        ? EXTRA_SECTION_LABELS[id as keyof typeof EXTRA_SECTION_LABELS]!(strings)
        : nav[id as keyof NavStrings] as string,
      group: 'sections' as const,
      run: () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }),
    })),
    ...LANGS.map((l) => ({
      id: `lang-${l}`,
      label: `${t.langPrefix}${LANG_LABELS[l]}`,
      group: 'actions' as const,
      run: () => setLang(l),
    })),
    {
      id: 'dark',
      label: isDark ? t.lightAction : t.darkAction,
      group: 'actions' as const,
      run: toggleDark,
    },
    {
      id: 'email',
      label: t.copyEmail,
      group: 'actions' as const,
      run: copyEmail,
    },
    {
      id: 'github',
      label: t.openGitHub,
      group: 'actions' as const,
      run: () => window.open('https://github.com/ospanbayevaa', '_blank', 'noopener,noreferrer'),
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActive(0);
  }, [setOpen]);

  // Global Ctrl+K / Cmd+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  // Open state: focus, escape, focus trap
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, filtered.length - 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      }
      if (e.key === 'Enter' && filtered[active]) {
        e.preventDefault();
        filtered[active].run();
        close();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, filtered, active, close]);

  // Keep the active item visible
  useEffect(() => {
    listRef.current
      ?.querySelectorAll('li')
      [active]?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  const sections = filtered.filter((a) => a.group === 'sections');
  const others = filtered.filter((a) => a.group === 'actions');

  const renderGroup = (items: PaletteAction[], groupLabel: string) =>
    items.length > 0 && (
      <li>
        <p className="px-4 pt-3 pb-1 text-xs uppercase tracking-[0.2em] text-ink-400 dark:text-ink-300">
          {groupLabel}
        </p>
        <ul>
          {items.map((a) => {
            const flatIdx = filtered.indexOf(a);
            return (
              <li key={a.id}>
                <button
                  onClick={() => {
                    a.run();
                    close();
                  }}
                  onMouseEnter={() => setActive(flatIdx)}
                  className={`block w-full px-4 py-2.5 text-left text-sm transition-colors ${
                    flatIdx === active
                      ? 'bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-300'
                      : 'text-ink-700 dark:text-cream-200'
                  }`}
                >
                  {a.label}
                </button>
              </li>
            );
          })}
        </ul>
      </li>
    );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-ink-900/60 p-4 pt-24 animate-fade-in"
      onClick={close}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl bg-cream-100 shadow-2xl dark:bg-ink-800"
      >
        <div className="flex items-center gap-3 border-b border-ink-200 dark:border-ink-700 px-4">
          <Search size={16} className="shrink-0 text-ink-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-ink-400"
          />
          <button
            onClick={close}
            aria-label={t.close}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-700"
          >
            <X size={16} />
          </button>
        </div>

        {filtered.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-ink-400">{t.noResults}</p>
        ) : (
          <ul ref={listRef} className="max-h-80 overflow-y-auto pb-2">
            {renderGroup(sections, t.sections)}
            {renderGroup(others, t.actions)}
          </ul>
        )}
      </div>
    </div>
  );
}
