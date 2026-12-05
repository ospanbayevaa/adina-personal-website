import { describe, it, expect } from 'vitest';
import { translations, type Strings, type Lang } from '../src/i18n';

const en = translations.en as unknown as Record<string, unknown>;
const otherLangs: Lang[] = ['kk', 'ru', 'zh'];

function keyPaths(obj: unknown, prefix = ''): string[] {
  if (obj === null || typeof obj !== 'object') return [prefix];
  if (Array.isArray(obj)) {
    // arrays: check same length; recurse into each element
    return obj.flatMap((v, i) => keyPaths(v, `${prefix}[${i}]`));
  }
  const rec = obj as Record<string, unknown>;
  return Object.keys(rec).flatMap((k) => keyPaths(rec[k], prefix ? `${prefix}.${k}` : k));
}

function sortDeep(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(sortDeep);
  if (v !== null && typeof v === 'object') {
    return Object.fromEntries(
      Object.entries(v as Record<string, unknown>)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, val]) => [k, sortDeep(val)])
    );
  }
  return v;
}

describe('translation parity', () => {
  it('every language has exactly the same key paths as English', () => {
    const enPaths = keyPaths(en).sort();
    for (const lang of otherLangs) {
      const other = translations[lang] as unknown as Record<string, unknown>;
      const otherPaths = keyPaths(other).sort();
      expect(otherPaths, `language "${lang}" key paths differ from English`).toEqual(enPaths);
    }
  });

  it('every language has the same shape (sorted deep structure) as English', () => {
    for (const lang of otherLangs) {
      const other = translations[lang] as unknown as Record<string, unknown>;
      expect(sortDeep(Object.keys(other).map((k) => typeof other[k])).toString()).toBe(
        sortDeep(Object.keys(en).map((k) => typeof en[k])).toString()
      );
    }
  });

  it('no translation value is empty', () => {
    for (const lang of Object.keys(translations) as Lang[]) {
      const t = translations[lang] as unknown as Strings;
      const check = (v: unknown, path: string) => {
        if (typeof v === 'string') {
          expect(v.length > 0, `${lang}: empty string at ${path}`).toBe(true);
        } else if (Array.isArray(v)) {
          v.forEach((item, i) => check(item, `${path}[${i}]`));
        } else if (v !== null && typeof v === 'object') {
          Object.entries(v as Record<string, unknown>).forEach(([k, val]) =>
            check(val, `${path}.${k}`)
          );
        }
      };
      check(t, lang);
    }
  });
});
