import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { unzipSync } from 'fflate';
// @ts-expect-error plain JS module without types
import { isHeic, outName, decodeHeic } from '../extension-heic/heic.js';

async function lib() {
  const m = await import('libheif-js/libheif-wasm/libheif-bundle.mjs');
  const mod = m.default();
  await mod.ready;
  return mod;
}

const manifest = JSON.parse(readFileSync('extension-heic/manifest.json', 'utf8'));
const ZIP = `dist/heic-to-jpg-extension/stayfile-heic-to-jpg-${manifest.version}.zip`;

describe('heic helpers', () => {
  test('keeps the photo name and swaps the extension', () => {
    expect(outName('IMG_0042.HEIC', 'jpg')).toBe('IMG_0042.jpg');
    expect(outName('a.b.heic', 'png')).toBe('a.b.png');
    expect(outName('', 'jpg')).toBe('photo.jpg');
  });

  test('spots HEIC files by type or name', () => {
    expect(isHeic({ name: 'x.HEIF', type: '' })).toBe(true);
    expect(isHeic({ name: 'x.jpg', type: 'image/jpeg' })).toBe(false);
  });

  test('decodes a real HEIC to RGBA pixels', async () => {
    const px = await decodeHeic(await lib(), new Uint8Array(readFileSync('test/fixtures/sample.heic')));
    expect(px.width).toBe(64);
    expect(px.height).toBe(48);
  });
});

describe('extension-heic manifest', () => {
  test('asks for no permissions and fits the store limits', () => {
    expect(manifest.manifest_version).toBe(3);
    for (const key of ['permissions', 'host_permissions', 'optional_host_permissions', 'content_scripts']) {
      expect(key in manifest).toBe(false);
    }
    expect(manifest.name.length).toBeLessThanOrEqual(75);
    expect(manifest.description.length).toBeLessThanOrEqual(132);
    expect(manifest.content_security_policy.extension_pages).toBe(
      "script-src 'self' 'wasm-unsafe-eval'; object-src 'self';",
    );
  });
});

describe.skipIf(!existsSync('dist/index.html'))('extension-heic zip', () => {
  test('holds what Chrome needs and nothing else', () => {
    const names = Object.keys(unzipSync(readFileSync(ZIP)));
    expect(names).toContain('manifest.json');
    expect(names).toContain('background.js');
    expect(names).toContain('convert.html');
    expect(names).toContain('vendor/libheif-bundle.js');
    expect(names).toContain('vendor/LICENSE');
    expect(names).toContain('vendor/NOTICE.txt');
    expect(names.some((n) => n.endsWith('.md') || n.startsWith('store/'))).toBe(false);
  });

  test('vendored decoder is the unmodified libheif-js bundle', () => {
    const files = unzipSync(readFileSync(ZIP));
    const original = readFileSync('node_modules/libheif-js/libheif-wasm/libheif-bundle.mjs');
    expect(Buffer.compare(files['vendor/libheif-bundle.js'], original)).toBe(0);
  });
});
