import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { unzipSync } from 'fflate';

const manifest = JSON.parse(readFileSync('extension/manifest.json', 'utf8'));
const ZIP = `dist/image-saver/stayfile-image-saver-${manifest.version}.zip`;

describe.skipIf(!existsSync('dist/index.html'))('extension zip', () => {
  test('holds what Chrome needs and nothing else', () => {
    const names = Object.keys(unzipSync(readFileSync(ZIP)));
    expect(names).toContain('manifest.json');
    expect(names).toContain('background.js');
    expect(names).toContain('convert.js');
    expect(names.some((n) => n.endsWith('.md') || n.startsWith('store/'))).toBe(false);
    expect(names).toContain('icons/128.png');
    expect(names).toContain('help.html');
    expect(manifest.description.length).toBeLessThanOrEqual(132);
    expect(manifest.name.length).toBeLessThanOrEqual(75);
  });

  test('Pro permissions and the Pro page follow the flag in pro.js', () => {
    const files = unzipSync(readFileSync(ZIP));
    const zipped = JSON.parse(new TextDecoder().decode(files['manifest.json']));
    const proOn = /export const PRO_ENABLED = true;/.test(readFileSync('extension/pro.js', 'utf8'));
    expect(manifest.permissions).toEqual(['contextMenus', 'downloads']);
    expect(zipped.permissions.includes('scripting')).toBe(proOn);
    expect(zipped.permissions.includes('storage')).toBe(proOn);
    expect('pro.html' in files).toBe(proOn);
    expect('license.js' in files).toBe(proOn);
    expect('zip.js' in files).toBe(true);
  });
});
