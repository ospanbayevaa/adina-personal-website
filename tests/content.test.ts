import { describe, it, expect } from 'vitest';
import { translations, LANGS, LANG_LABELS, DEFAULT_LANG, getStrings, type Lang } from '../src/i18n';
import { bucketImages, localImages } from '../src/data/images';

const all = LANGS.map((lang) => [lang, translations[lang]] as const);

// Collect every string of one language (for privacy / content checks).
function allText(v: unknown): string[] {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(allText);
  if (v !== null && typeof v === 'object') return Object.values(v).flatMap(allText);
  return [];
}

describe('languages and switching (FR: 4 languages)', () => {
  it('supports exactly KK, RU, EN and ZH, each with a switcher label', () => {
    expect(LANGS).toEqual(['kk', 'ru', 'en', 'zh']);
    for (const lang of LANGS) expect(LANG_LABELS[lang]).toBeTruthy();
  });

  it('getStrings returns the chosen language and falls back to English', () => {
    expect(getStrings('ru').nav.contact).toBe('Контакты');
    expect(getStrings('zh').nav.contact).toBe('联系');
    expect(getStrings('xx' as Lang)).toBe(translations[DEFAULT_LANG]);
    expect(DEFAULT_LANG).toBe('en');
  });

  it('every language has a page title and description with the name', () => {
    for (const [lang, t] of all) {
      expect(t.meta.title, lang).toMatch(/Adina|Адина/);
      expect(t.meta.description.length, lang).toBeGreaterThan(20);
    }
  });

  it('navigation labels are unique inside each language', () => {
    for (const [lang, t] of all) {
      const n = t.nav;
      const labels = [n.now, n.education, n.courses, n.projects, n.achievements,
        n.languages, n.hobbies, n.game, n.future, n.contact];
      expect(new Set(labels).size, lang).toBe(labels.length);
    }
  });
});

describe('content is consistent in all languages', () => {
  it('has 6 courses, 2 projects, 3 achievements and 6 hobbies everywhere', () => {
    for (const [lang, t] of all) {
      expect(t.courses.items, lang).toHaveLength(6);
      expect(t.projects.items, lang).toHaveLength(2);
      expect(t.achievements.items, lang).toHaveLength(3);
      expect(t.hobbies.items, lang).toHaveLength(6);
    }
  });

  it('language bars use the same percentages (0-100) in every language', () => {
    const enPercents = translations.en.languages.items.map((i) => i.percent);
    for (const [lang, t] of all) {
      const p = t.languages.items.map((i) => i.percent);
      expect(p, lang).toEqual(enPercents);
      p.forEach((x) => expect(x >= 0 && x <= 100, lang).toBe(true));
    }
  });

  it('game has 3 statements and exactly one lie, at the same position', () => {
    const enLie = translations.en.game.statements.findIndex((s) => s.isLie);
    for (const [lang, t] of all) {
      expect(t.game.statements, lang).toHaveLength(3);
      expect(t.game.statements.filter((s) => s.isLie), lang).toHaveLength(1);
      expect(t.game.statements.findIndex((s) => s.isLie), lang).toBe(enLie);
    }
  });

  it('bucket list has 8 dreams with 8 alt texts in every language (8 map pins)', () => {
    for (const [lang, t] of all) {
      expect(t.future.items, lang).toHaveLength(8);
      expect(t.future.alts, lang).toHaveLength(8);
    }
  });

  it('bookshelf has 3 books with title and author in every language', () => {
    for (const [lang, t] of all) {
      expect(t.books.items, lang).toHaveLength(3);
      for (const book of t.books.items) {
        expect(book.label, lang).toBeTruthy();
        expect(book.title, lang).toBeTruthy();
        expect(book.author, lang).toBeTruthy();
        expect(book.note.length, lang).toBeGreaterThan(10);
      }
    }
  });
});

describe('images and licences (T2)', () => {
  it('every dream has an https image and none is Unsplash+ premium', () => {
    const imgs = bucketImages as unknown as Record<number, { url: string }>;
    for (let i = 0; i < 8; i++) {
      expect(imgs[i]?.url, `dream #${i}`).toMatch(/^https:\/\//);
      expect(imgs[i].url, `dream #${i}`).not.toContain('plus.unsplash.com');
    }
  });

  it('own photos (KBTU, project screenshots) are local files', () => {
    for (const path of Object.values(localImages)) expect(path).toMatch(/^\/[\w-]+\.(jpg|png)$/);
  });
});

describe('privacy (NFR)', () => {
  it('no phone number appears anywhere on the site', () => {
    for (const [lang, t] of all) {
      for (const s of allText(t)) expect(s, lang).not.toMatch(/\+?\d[\d\s()-]{8,}\d/);
    }
  });

  it('privacy note exists in every language', () => {
    for (const [lang, t] of all) {
      expect(t.privacy.title, lang).toBeTruthy();
      expect(t.privacy.text.length, lang).toBeGreaterThan(40);
    }
  });
  describe('future study and career plans', () => {
  it('every language describes study and career plans', () => {
    for (const [lang, t] of all) {
      expect(t.future.subtitle, lang).toContain('Big Data');
    }
  });
});
});