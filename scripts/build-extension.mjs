// Zips extension/ into dist/image-saver/stayfile-image-saver-<version>.zip for the Chrome Web Store and Edge Add-ons.
// Runs after astro build (astro empties dist first). Only the files the browser needs go in: no STORE.md, no store/ images.
// Pro: when extension/pro.js says PRO_ENABLED = true, the zip's manifest gets the Pro permissions and the Pro page.
// When it is false, neither is in the zip, so a reviewer sees no permission the extension does not use.
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { zipSync, strToU8 } from 'fflate';

const SRC = 'extension';
const PRO_ONLY = ['pro.html', 'pro-page.js', 'license.js'];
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

// With Pro on, the Firefox manifest also declares the license key (authenticationInfo) as optional data: license.js asks first.
// Firefox gets its own zip with the same files. Only the manifest differs: a background script in place of
// the service worker, the add-on id and the data collection answer (none). The Chrome zip above is unchanged.
const firefox = {
  ...manifest,
  background: { scripts: ['background.js'], type: 'module' },
  browser_specific_settings: {
    gecko: { id: 'image-saver@stayfile.app', strict_min_version: '140.0', data_collection_permissions: pro ? { required: ['none'], optional: ['authenticationInfo'] } : { required: ['none'] } },
  },
};
const ffZip = join(out, `stayfile-image-saver-${manifest.version}-firefox.zip`);
writeFileSync(ffZip, zipSync({ ...files, 'manifest.json': strToU8(JSON.stringify(firefox, null, 2) + '\n') }, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));
console.log(`extension firefox: ${ffZip} (${Object.keys(files).length} files, Pro ${pro ? 'on' : 'off'})`);
