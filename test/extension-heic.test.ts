import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { unzipSync } from 'fflate';

const manifest = JSON.parse(readFileSync('extension-heic/manifest.json', 'utf8'));
const ZIP = `dist/heic-to-jpg-extension/stayfile-heic-to-jpg-${manifest.version}.zip`;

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
