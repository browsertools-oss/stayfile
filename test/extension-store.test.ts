// Checks the Edge Add-ons search terms in extension/STORE.md against the store limits.
import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const STORE = readFileSync(resolve('extension/STORE.md'), 'utf8');

function searchTerms(): string[] {
  const lines = STORE.split('\n');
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

describe('extension store search terms', () => {
  test('there are seven terms', () => {
    expect(searchTerms()).toHaveLength(7);
  });

  test('every term is 30 characters or fewer', () => {
    for (const term of searchTerms()) {
      expect(term.length, term).toBeLessThanOrEqual(30);
    }
  });

  test('21 words or fewer in all', () => {
    const words = searchTerms().flatMap((term) => term.toLowerCase().split(/\s+/));
    expect(words.length).toBeLessThanOrEqual(21);
  });

  test('no word is used twice', () => {
    const words = searchTerms().flatMap((term) => term.toLowerCase().split(/\s+/));
    expect(new Set(words).size).toBe(words.length);
  });
});
