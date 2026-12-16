// Zips extension-heic/ into dist/heic-to-jpg-extension/stayfile-heic-to-jpg-<version>.zip for the Chrome Web Store and Edge Add-ons.
// Runs after astro build. Only what the browser needs goes in: no STORE.md, no README, no store/ images.
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { zipSync, strToU8 } from 'fflate';

const SRC = 'extension-heic';
const manifest = JSON.parse(readFileSync(join(SRC, 'manifest.json'), 'utf8'));
const files = {};
// Pro: license.js, photo-date.js and pro-ui.js go in only when extension-heic/pro.js says PRO_ENABLED = true.
const PRO_ONLY = ['license.js', 'photo-date.js', 'pro-ui.js'];
const pro = /export const PRO_ENABLED = true;/.test(readFileSync(join(SRC, 'pro.js'), 'utf8'));
for (const name of readdirSync(SRC)) if (/\.(json|js|html|css)$/.test(name) && (pro || !PRO_ONLY.includes(name))) files[name] = readFileSync(join(SRC, name));
if (existsSync(join(SRC, 'icons'))) for (const name of readdirSync(join(SRC, 'icons'))) if (name.endsWith('.png')) files[`icons/${name}`] = readFileSync(join(SRC, 'icons', name));
for (const name of ['libheif-bundle.js', 'LICENSE', 'NOTICE.txt']) files[`vendor/${name}`] = readFileSync(join(SRC, 'vendor', name));
const out = join('dist', 'heic-to-jpg-extension');
mkdirSync(out, { recursive: true });
const zip = join(out, `stayfile-heic-to-jpg-${manifest.version}.zip`);
writeFileSync(zip, zipSync(files, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
console.log(`heic extension: ${zip} (${Object.keys(files).length} files, Pro ${pro ? 'on' : 'off'})`);

// With Pro on, the Firefox manifest also declares the license key (authenticationInfo) as optional data: license.js asks first.
// Firefox gets its own zip with the same files. Only the manifest differs: Firefox runs a background
// script, not a service worker, and needs an add-on id and the data collection answer (none).
// The Chrome zip above keeps the manifest exactly as it is in extension-heic/.
const firefox = {
  ...manifest,
  background: { scripts: ['background.js'], type: 'module' },
  browser_specific_settings: {
    gecko: { id: 'heic-to-jpg@stayfile.app', strict_min_version: '140.0', data_collection_permissions: pro ? { required: ['none'], optional: ['authenticationInfo'] } : { required: ['none'] } },
  },
};
const ffZip = join(out, `stayfile-heic-to-jpg-${manifest.version}-firefox.zip`);
writeFileSync(ffZip, zipSync({ ...files, 'manifest.json': strToU8(JSON.stringify(firefox, null, 2) + '\n') }, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
console.log(`heic extension firefox: ${ffZip} (${Object.keys(files).length} files, Pro ${pro ? 'on' : 'off'})`);
