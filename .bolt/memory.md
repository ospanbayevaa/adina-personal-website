# Project memory

## Product intent & audience

- Personal portfolio website for Adina Ospanbayeva (developer).
- Quadri-lingual: Kazakh (KK), Russian (RU), English (EN), Chinese (ZH) via `src/i18n.ts`, with live `<html lang>`/title/meta updates.
- Sections: Now, Education (Lyceum, KBTU), Courses, Projects (Smart Campus, Expense Tracker), Dream map, Bookshelf, Languages, Hobbies, Privacy, Contact form (mailto-only, client-side validation), plus a terminal (backtick shortcut) and command palette (Ctrl/Cmd+K).
- Deploy target: InfinityFree shared hosting (`dist/` → `htdocs/`).

## Brand personality & voice

- Professional, privacy-conscious personal site; no data collection, choices stored in browser only.

## Visual design & UX direction

- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias.
- Dark-mode toggle, language switcher, card-based layouts, burger menu below xl (1280px); `whitespace-nowrap` on nav labels/language switcher.
- Dream map: real map projection for pins; pulse ring centred on dot; hover/focus tooltips.
- Languages section: "learning" tag only for Chinese and Turkish (≤50% proficiency).
- Local images in `public/images/`, referenced as `/images/<file>`; alt texts translated in all languages.
- Bookshelf: three CSS book spines (muted deep green, burgundy, navy), vertical text, hover/focus slide-out, click/Enter opens detail card, Esc closes, keyboard accessible, respects `prefers-reduced-motion`; no images/covers (copyrighted). Hobbies modal locks body scroll and traps focus — this is the established modal pattern.

## Decisions, constraints & rationale

- `AGENTS.md` followed for review findings; fix policy: minimal changes, no layout/design changes when addressing review findings.
- No new dependencies beyond approved stack; bookshelf built with no deps/images; all bookshelf text in i18n `books` key.
- No invented photo credits/author names; Unsplash images listed in footer with direct links and license note; local photos preferred for personal content.
- Kazakh text corrections applied (e.g. "Арман тізімім", "Қараңғы режимді қосу"); privacy text standardized across languages.
- Verification ritual: run `npm test` and `npm run build` and report real output (latest: 16 tests passed incl. translation-parity; build OK, JS ~245 kB / 76.5 kB gzipped).
- Latest code review (read-only): all requirements met; no secrets/personal-data issues; external links have `rel="noopener noreferrer"`; form uses `encodeURIComponent`. Open findings:
  - Medium: missing focus traps + body-scroll lock in `Terminal.tsx` and `CommandPalette.tsx` (fix per Hobbies pattern).
  - Medium: dark-mode flash — add inline script in `index.html` reading the `adina-dark` localStorage key.
  - Medium: `SECTION_IDS` duplicated in `Nav.tsx`/`CommandPalette.tsx` and drifted (palette has `books`, nav doesn't) — move to shared module.
  - Low: Terminal backtick shortcut fires while typing in form inputs; `EMAIL`/`GITHUB_URL` duplicated across files; `EXTRA_SECTION_LABELS` indirection in palette; scroll-based active-section tracking could use IntersectionObserver.

## Open questions & assumptions

- User must add three local images: `public/images/kbtu.jpg`, `public/images/smart-campus.png`, `public/images/expense-tracker.png`.
- Unsplash URLs in footer assumed correct, not independently verified.