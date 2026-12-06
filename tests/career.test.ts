import { describe, it, expect } from 'vitest';
import { translations, LANGS } from '../src/i18n';

describe('future study and career plans', () => {
  it('every language describes study and career plans', () => {
    for (const lang of LANGS) {
      expect(translations[lang].future.subtitle, lang).toContain('Big Data');
    }
  });
});