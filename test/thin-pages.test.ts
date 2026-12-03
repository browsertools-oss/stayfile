// Page quality guard: counts each built page's own words (5-word runs no other page has).
// Runs only after `npm run build`. Writes the full list to dist/thin-pages.txt.
import { describe, expect, test } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const MIN = 250; // own words a page needs
const EXEMPT = ['/contact/']; // a contact page is short on purpose
const CEILING = 30; // thin pages allowed; lower it each time a batch is fixed, never raise it

function ownWords(): [number, string][] {
  const pages: Record<string, string[]> = {};
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) {
        if (!['_astro', 'vendor', 'fonts'].includes(name)) walk(p);
      } else if (name === 'index.html') {
        const html = readFileSync(p, 'utf8');
        const m = html.match(/<main[^>]*>([\s\S]*)<\/main>/);
        const body = (m ? m[1] : html).replace(/<(script|style|nav|svg)\b[\s\S]*?<\/\1>/g, ' ');
        const text = body.replace(/<[^>]+>/g, ' ').replace(/&#39;|&#x27;|&rsquo;/g, "'").replace(/&[a-z0-9#]+;/gi, ' ');
        const url = '/' + p.slice(DIST.length + 1).replace(/index\.html$/, '');
        pages[url] = text.toLowerCase().match(/[a-z0-9'’]+/g) ?? [];
      }
    }
  };
  walk(DIST);
  const seen = new Map<string, number>();
  const sets: Record<string, Set<string>> = {};
  for (const [url, w] of Object.entries(pages)) {
    const set = new Set<string>();
    for (let i = 0; i + 5 <= w.length; i++) set.add(w.slice(i, i + 5).join(' '));
    sets[url] = set;
    for (const k of set) seen.set(k, (seen.get(k) ?? 0) + 1);
  }
  return Object.entries(sets)
    .map(([url, set]): [number, string] => [[...set].filter((k) => seen.get(k) === 1).length, url])
    .sort((a, b) => a[0] - b[0]);
}

describe.skipIf(!existsSync(join(DIST, 'index.html')))('thin pages', () => {
  test(`at most ${CEILING} pages under ${MIN} own words`, () => {
    const rows = ownWords();
    const thin = rows.filter(([n, url]) => n < MIN && !EXEMPT.includes(url));
    writeFileSync(join(DIST, 'thin-pages.txt'), rows.map(([n, url]) => `${n} ${url}`).join('\n') + `\nthin: ${thin.length} of ${rows.length}\n`);
    console.log(`thin pages: ${thin.length} of ${rows.length}\n` + thin.map(([n, url]) => `${n} ${url}`).join('\n'));
    expect(thin.length).toBeLessThanOrEqual(CEILING);
  });
});