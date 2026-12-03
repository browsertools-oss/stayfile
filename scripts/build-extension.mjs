// Zips extension/ into dist/image-saver/stayfile-image-saver-<version>.zip for the Chrome Web Store.
// Runs after astro build (astro empties dist first). Only the files Chrome needs go in: no STORE.md, no store/ images.
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { zipSync } from 'fflate';

const SRC = 'extension';
const manifest = JSON.parse(readFileSync(join(SRC, 'manifest.json'), 'utf8'));
const files = {};
for (const name of readdirSync(SRC)) if (/\.(json|js|html|css)$/.test(name)) files[name] = readFileSync(join(SRC, name));
for (const dir of ['icons', 'vendor']) {
  if (!existsSync(join(SRC, dir))) continue;
  for (const name of readdirSync(join(SRC, dir))) if (/\.(png|js)$/.test(name)) files[`${dir}/${name}`] = readFileSync(join(SRC, dir, name));
}
const out = join('dist', 'image-saver');
mkdirSync(out, { recursive: true });
const zip = join(out, `stayfile-image-saver-${manifest.version}.zip`);
writeFileSync(zip, zipSync(files, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
console.log(`extension: ${zip} (${Object.keys(files).length} files)`);
