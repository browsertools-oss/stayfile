// Zips extension-photo/ into dist/photo-info-extension/stayfile-photo-info-<version>.zip (Chrome) and -firefox.zip.
// Runs after astro build. First it writes extension-photo/exif.js from src/lib/exif.ts with the types taken out
// (Node's own stripTypeScriptTypes), so the site and the extension read photos with the same code. exif.js is git-ignored.
// Pro: license.js, pro-ui.js and zip.js go in only when extension-photo/pro.js says PRO_ENABLED = true.
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { stripTypeScriptTypes } from 'node:module';
import { zipSync, strToU8 } from 'fflate';

const SRC = 'extension-photo';
writeFileSync(join(SRC, 'exif.js'), stripTypeScriptTypes(readFileSync(join('src', 'lib', 'exif.ts'), 'utf8')));
const manifest = JSON.parse(readFileSync(join(SRC, 'manifest.json'), 'utf8'));
const PRO_ONLY = ['license.js', 'pro-ui.js', 'zip.js'];
const pro = /export const PRO_ENABLED = true;/.test(readFileSync(join(SRC, 'pro.js'), 'utf8'));
const files = {};
for (const name of readdirSync(SRC)) if (/\.(json|js|html|css)$/.test(name) && (pro || !PRO_ONLY.includes(name))) files[name] = readFileSync(join(SRC, name));
if (existsSync(join(SRC, 'icons'))) for (const name of readdirSync(join(SRC, 'icons'))) if (name.endsWith('.png')) files[`icons/${name}`] = readFileSync(join(SRC, 'icons', name));
const out = join('dist', 'photo-info-extension');
mkdirSync(out, { recursive: true });
const zip = join(out, `stayfile-photo-info-${manifest.version}.zip`);
writeFileSync(zip, zipSync(files, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
console.log(`photo extension: ${zip} (${Object.keys(files).length} files, Pro ${pro ? 'on' : 'off'})`);

// With Pro on, the Firefox manifest also declares the license key (authenticationInfo) as optional data: license.js asks first.
// Firefox: same files, only the manifest differs (background script, add-on id, no data collected).
const firefox = {
  ...manifest,
  background: { scripts: ['background.js'], type: 'module' },
  browser_specific_settings: {
    gecko: { id: 'photo-info@stayfile.app', strict_min_version: '140.0', data_collection_permissions: pro ? { required: ['none'], optional: ['authenticationInfo'] } : { required: ['none'] } },
  },
};
const ffZip = join(out, `stayfile-photo-info-${manifest.version}-firefox.zip`);
writeFileSync(ffZip, zipSync({ ...files, 'manifest.json': strToU8(JSON.stringify(firefox, null, 2) + '\n') }, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
console.log(`photo extension firefox: ${ffZip} (${Object.keys(files).length} files, Pro ${pro ? 'on' : 'off'})`);
