// Zips extension/ into dist/image-saver/stayfile-image-saver-<version>.zip for the Chrome Web Store and Edge Add-ons.
// Runs after astro build (astro empties dist first). Only the files the browser needs go in: no STORE.md, no store/ images.
// Pro: when extension/pro.js says PRO_ENABLED = true, the zip's manifest gets the Pro permissions and the Pro page.
// When it is false, neither is in the zip, so a reviewer sees no permission the extension does not use.
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { zipSync, strToU8 } from 'fflate';

const SRC = 'extension';
const PRO_ONLY = ['pro.html', 'pro-page.js'];
const proSource = readFileSync(join(SRC, 'pro.js'), 'utf8');
const pro = /export const PRO_ENABLED = true;/.test(proSource);
const manifest = JSON.parse(readFileSync(join(SRC, 'manifest.json'), 'utf8'));
if (pro) {
  const extra = JSON.parse(proSource.match(/export const PRO_PERMISSIONS = (\[[^\]]*\]);/)[1].replace(/'/g, '"'));
  manifest.permissions = [...new Set([...manifest.permissions, ...extra])];
}
const files = {};
for (const name of readdirSync(SRC)) {
  if (!/\.(json|js|html|css)$/.test(name)) continue;
  if (!pro && PRO_ONLY.includes(name)) continue;
  files[name] = name === 'manifest.json' ? strToU8(JSON.stringify(manifest, null, 2) + '\n') : readFileSync(join(SRC, name));
}
for (const dir of ['icons', 'vendor']) {
  if (!existsSync(join(SRC, dir))) continue;
  for (const name of readdirSync(join(SRC, dir))) if (/\.(png|js)$/.test(name)) files[`${dir}/${name}`] = readFileSync(join(SRC, dir, name));
}
const out = join('dist', 'image-saver');
mkdirSync(out, { recursive: true });
const zip = join(out, `stayfile-image-saver-${manifest.version}.zip`);
writeFileSync(zip, zipSync(files, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
console.log(`extension: ${zip} (${Object.keys(files).length} files, Pro ${pro ? 'on' : 'off'})`);
