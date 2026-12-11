// Checks the Edge Add-ons search terms in each STORE.md against the store limits.
import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function searchTerms(store: string): string[] {
  const lines = store.split('\n');
  const start = lines.findIndex((line) => line.includes('Search terms'));
  if (start === -1) return [];
  const terms: string[] = [];
  for (let i = start + 1; i < lines.length; i++) {
    const match = lines[i].match(/^\s*\d+\.\s+(.+?)\s*$/);
    if (!match) break;
    terms.push(match[1]);
  }
  return terms;
}

for (const file of ['extension/STORE.md', 'extension-heic/STORE.md']) {
  const STORE = readFileSync(resolve(file), 'utf8');

  describe(`extension store search terms: ${file}`, () => {
    test('there are seven terms', () => {
      expect(searchTerms(STORE)).toHaveLength(7);
    });

    test('every term is 30 characters or fewer', () => {
      for (const term of searchTerms(STORE)) {
        expect(term.length, term).toBeLessThanOrEqual(30);
      }
    });

    test('21 words or fewer in all', () => {
      const words = searchTerms(STORE).flatMap((term) => term.toLowerCase().split(/\s+/));
      expect(words.length).toBeLessThanOrEqual(21);
    });

    test('no word is used twice', () => {
      const words = searchTerms(STORE).flatMap((term) => term.toLowerCase().split(/\s+/));
      expect(new Set(words).size).toBe(words.length);
    });
  });
}

describe('HEIC store name', () => {
  test('the quoted name matches the manifest name', () => {
    const store = readFileSync(resolve('extension-heic/STORE.md'), 'utf8');
    const manifest = JSON.parse(readFileSync(resolve('extension-heic/manifest.json'), 'utf8'));
    const nameSection = store.split('## Name')[1] ?? '';
    const quoted = nameSection.match(/"([^"]+)"/)?.[1];
    expect(quoted).toBe(manifest.name);
  });

  test('HEIC Chrome description names the output formats once', () => {
    const store = readFileSync(resolve('extension-heic/STORE.md'), 'utf8');
    const desc = store.split('## Description')[1].split('## Single purpose')[0];
    expect(desc.split('JPG, PNG or WebP').length - 1).toBe(1);
    expect(desc).not.toMatch(/JPG and WebP|PNG and WebP/);
  });
});
