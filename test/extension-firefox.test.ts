import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { unzipSync, strFromU8 } from 'fflate';

// Each extension ships two zips: one for Chrome and Edge, one for Firefox. Only the manifest may differ.
export const KITS = [
  { name: 'heic', dir: 'extension-heic', base: 'dist/heic-to-jpg-extension/stayfile-heic-to-jpg', id: 'heic-to-jpg@stayfile.app' },
  { name: 'image saver', dir: 'extension', base: 'dist/image-saver/stayfile-image-saver', id: 'image-saver@stayfile.app' },
  { name: 'photo info', dir: 'extension-photo', base: 'dist/photo-info-extension/stayfile-photo-info', id: 'photo-info@stayfile.app' },
];

const manifestOf = (zip: string) => JSON.parse(strFromU8(unzipSync(readFileSync(zip))['manifest.json']));

for (const kit of KITS) {
  const version = JSON.parse(readFileSync(`${kit.dir}/manifest.json`, 'utf8')).version;
  const chromeZip = `${kit.base}-${version}.zip`;
  const firefoxZip = `${kit.base}-${version}-firefox.zip`;

  describe.skipIf(!existsSync('dist/index.html'))(`${kit.name} Firefox zip`, () => {
    test('has the same files and bytes as the Chrome zip, except the manifest', () => {
      const c = unzipSync(readFileSync(chromeZip));
      const f = unzipSync(readFileSync(firefoxZip));
      expect(Object.keys(f).sort()).toEqual(Object.keys(c).sort());
      for (const name of Object.keys(c)) {
        if (name === 'manifest.json') continue;
        expect(Buffer.compare(Buffer.from(f[name]), Buffer.from(c[name])), name).toBe(0);
      }
    });

    test('runs a background script, has an add-on id and collects no data', () => {
      const f = manifestOf(firefoxZip);
      const c = manifestOf(chromeZip);
      expect(f.background).toEqual({ scripts: ['background.js'], type: 'module' });
      expect(f.browser_specific_settings).toEqual({
        gecko: { id: kit.id, strict_min_version: '140.0', data_collection_permissions: { required: ['none'] } },
      });
      const { background: _fb, browser_specific_settings: _fs, ...fRest } = f;
      const { background: _cb, ...cRest } = c;
      expect(fRest).toEqual(cRest);
    });

    test('the Chrome zip keeps its service worker and has no Firefox keys', () => {
      const c = manifestOf(chromeZip);
      expect(c.background.service_worker).toBe('background.js');
      expect('browser_specific_settings' in c).toBe(false);
    });
  });
}
