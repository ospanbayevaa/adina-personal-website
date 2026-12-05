# Adina Ospanbayeva — personal website (TSIS #01)

Personal website of Adina Ospanbayeva, 3rd-year Information Systems student at KBTU (Almaty).
Built with vibe-coding in Bolt.new, then reviewed and corrected by hand.

## Features
- 4 languages: Kazakh (KK), Russian (RU), English (EN), Chinese (中文); the choice is saved in the browser, and `<html lang>` and the page title change with the language
- Dark / light mode
- Command palette (Cmd/Ctrl + K) and a small terminal (help, about, skills, projects, languages, dream)
- Sections: Hero, Now, Education, Courses (flip cards), Projects, Achievements, Languages, Hobbies (lightbox), Me / Not me, Two truths and a lie, Bucket list with Dream Map, Contact
- Contact form with validation (opens the visitor's email app, nothing is stored)
- Respects `prefers-reduced-motion`

## Tech stack
React, TypeScript, Vite, Tailwind CSS, lucide-react icons, Vitest.

## Run locally
    npm install
    npm run dev      # development server
    npm test         # 16 automated tests (Vitest)
    npm run build    # production build into dist/

## Deploy
1. `npm run build`
2. Upload the contents of `dist/` (index.html and the assets folder) to `htdocs` on InfinityFree.
3. Enable the free SSL certificate so the site opens over HTTPS.

## Privacy
No phone number, home address, grades or documents are published. The site collects no personal data;
only the language and theme choice are kept in localStorage.

## Photo credits
Photos from Unsplash (Unsplash License). KBTU photo and project screenshots by Adina Ospanbayeva.

## Project structure
    src/components   UI sections
    src/data         image links
    src/i18n.ts      all texts in 4 languages
    tests/           i18n parity and content tests