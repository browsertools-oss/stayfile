// Zips extension-heic/ into dist/heic-to-jpg-extension/stayfile-heic-to-jpg-<version>.zip for the Chrome Web Store and Edge Add-ons.
// Runs after astro build. Only what the browser needs goes in: no STORE.md, no README, no store/ images.
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { zipSync } from 'fflate';

const SRC = 'extension-heic';
const manifest = JSON.parse(readFileSync(join(SRC, 'manifest.json'), 'utf8'));
const files = {};
for (const name of readdirSync(SRC)) if (/\.(json|js|html|css)$/.test(name)) files[name] = readFileSync(join(SRC, name));
if (existsSync(join(SRC, 'icons'))) for (const name of readdirSync(join(SRC, 'icons'))) if (name.endsWith('.png')) files[`icons/${name}`] = readFileSync(join(SRC, 'icons', name));
for (const name of ['libheif-bundle.js', 'LICENSE', 'NOTICE.txt']) files[`vendor/${name}`] = readFileSync(join(SRC, 'vendor', name));
const out = join('dist', 'heic-to-jpg-extension');
mkdirSync(out, { recursive: true });
const zip = join(out, `stayfile-heic-to-jpg-${manifest.version}.zip`);
writeFileSync(zip, zipSync(files, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
console.log(`heic extension: ${zip} (${Object.keys(files).length} files)`);
