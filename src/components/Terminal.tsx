import { useCallback, useEffect, useRef, useState } from 'react';
import type { TerminalStrings } from '@/i18n';

interface TerminalProps {
  t: TerminalStrings;
  open: boolean;
  setOpen: (v: boolean) => void;
}

interface Line {
  kind: 'cmd' | 'out';
  text: string;
}

export function Terminal({ t, open, setOpen }: TerminalProps) {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const run = useCallback(
    (raw: string) => {
      const cmd = raw.trim().toLowerCase();
      const out: Line[] = [{ kind: 'cmd', text: raw }];
      if (cmd === 'clear') {
        setLines([]);
        setInput('');
        return;
      }
      if (cmd === 'exit') {
        setLines([...lines, ...out]);
        setInput('');
        setTimeout(() => setOpen(false), 300);
        return;
      }
      const answers: Record<string, string[]> = {
        help: t.help,
        about: t.about,
        skills: t.skills,
        projects: t.projects,
        languages: t.languages,
        dream: t.dream,
      };
      if (cmd in answers) {
        for (const line of answers[cmd]) out.push({ kind: 'out', text: line });
      } else if (cmd === '') {
        // empty enter, just echo
      } else {
        out.push({ kind: 'out', text: t.unknown });
      }
      setLines((prev) => [...prev, ...out]);
      setInput('');
    },
    [lines, t, setOpen]
  );

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  // Backtick shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '`' && !open) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[75] flex items-end justify-center bg-ink-900/60 p-4 pb-10 animate-fade-in sm:items-center"
      onClick={() => setOpen(false)}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl bg-ink-900 shadow-2xl ring-1 ring-ink-700"
      >
        <div className="flex items-center justify-between border-b border-ink-700 px-4 py-2.5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-300">
            {t.title}
          </span>
          <button
            onClick={() => setOpen(false)}
            aria-label={t.bye}
            className="text-xs text-ink-400 hover:text-cream-100"
          >
            ✕
          </button>
        </div>

        <div ref={bodyRef} className="max-h-72 overflow-y-auto px-4 py-3 text-sm">
          {lines.length === 0 && (
            <p className="text-ink-400">{t.hint}</p>
          )}
          {lines.map((line, i) =>
            line.kind === 'cmd' ? (
              <p key={i} className="font-mono text-accent-300">
                $ {line.text}
              </p>
            ) : (
              <p key={i} className="font-mono text-cream-100/90">
                {line.text}
              </p>
            )
          )}
        </div>

        <div className="flex items-center gap-2 border-t border-ink-700 px-4 py-3">
          <span className="font-mono text-accent-400">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') run(input);
            }}
            className="w-full bg-transparent font-mono text-sm text-cream-100 outline-none"
            aria-label={t.title}
          />
        </div>
      </div>
    </div>
  );
}
