# AGENTS.md — Rules for AI assistants working on this project

## Scope

Static one-page personal website: React + TypeScript + Vite + Tailwind CSS.
Output is the `dist/` folder deployed to InfinityFree `htdocs/`. No backend,
no login, no database.

## Commands

- `npm run dev` — start the dev server
- `npm run build` — production build to `dist/`
- `npm run typecheck` — TypeScript check
- `npm run lint` — ESLint

## Truthful content only

Never invent facts about the owner. Only use the content the owner has
explicitly provided. The published facts (name, university, field, city,
graduation year, courses, projects) are already in `src/i18n.ts` — keep them
as-is unless the owner explicitly asks to change them.

## Do not add personal data

This is a personal website. **Never** add a phone number, home address, national
ID, student ID, grades, or any other sensitive personal information — even if
asked. If new personal content is needed, ask the owner to provide it and place
it only where they approve.

## Do not add secrets

This is a static-only project. There are no API keys, tokens, or backend
credentials. Never commit secrets, `.env` files with real values, or hard-coded
passwords.

## No new dependencies without approval

Do **not** install new npm packages without explicit approval. The stack is
React + TypeScript + Vite + Tailwind CSS + lucide-react. If a feature seems to
need a new library, propose it first and explain why it is necessary.

## Show a plan before big changes

For large changes (new sections, restructure, design overhaul, changing the
i18n structure, etc.), describe the plan before implementing. Small fixes and
obvious bug fixes can be done directly.

## Keep it static

No backend, no login, no database, no server-side code. The output is static
files in `dist/` that can be uploaded to any static host (e.g. InfinityFree
`htdocs/`).

## i18n is the single source of text

All user-facing text (menu, buttons, headings, page title, alt texts) lives in
`src/i18n.ts` and must be provided in all three languages: **Kazakh, Russian,
English**. Do not hard-code strings in components.

## Images

Use only real Unsplash photo URLs (`images.unsplash.com`). Store every image URL
and photographer credit in `src/data/images.ts`. Every image needs translated
alt text from `src/i18n.ts`. Do not download images into the repo.

## Design constraints

- Cream background, black text, one accent colour (defined in `tailwind.config.js`).
- Do not introduce purple / indigo / violet hues.
- Large serif headings + clean sans-serif body.
- Keep it restrained and readable: 1–2 strong photos per section, no clutter.
- Respect `prefers-reduced-motion`, keep things keyboard-accessible, and keep
  contrast readable in both light and dark mode.
