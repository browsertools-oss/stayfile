import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { unzipSync } from 'fflate';
// @ts-expect-error plain JS module without types
import { heicExif, readExif, dateName, dateExif, addExifToJpeg } from '../extension-heic/photo-date.js';
// @ts-expect-error plain JS module without types
import { fitSize } from '../extension-heic/heic.js';
// @ts-expect-error plain JS module without types
import { PRO_ENABLED } from '../extension-heic/pro.js';

// The smallest HEIC-shaped file that holds one Exif item (ftyp, meta with iinf and iloc, mdat). Tests only.
function box(type: string, ...parts: ArrayLike<number>[]) {
  const body = parts.flatMap((p) => Array.from(p));
  const n = body.length + 8;
  return Uint8Array.from([n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255, ...Array.from(type, (c) => c.charCodeAt(0)), ...body]);
}
function fakeHeic(tiff: Uint8Array) {
  const ascii = (s: string) => Array.from(s, (c) => c.charCodeAt(0));
  const be = (n: number) => [n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255];
  const ftyp = box('ftyp', ascii('heic'), [0, 0, 0, 0]);
  const hdlr = box('hdlr', [0, 0, 0, 0, 0, 0, 0, 0], ascii('pict'), new Array(13).fill(0));
  const iinf = box('iinf', [0, 0, 0, 0, 0, 1], box('infe', [2, 0, 0, 0, 0, 1, 0, 0], ascii('Exif'), [0]));
  const payload = Uint8Array.from([0, 0, 0, 0, ...tiff]);
  const ilocSize = 8 + 22;
  const offset = ftyp.length + 8 + 4 + hdlr.length + iinf.length + ilocSize + 8;
  const iloc = box('iloc', [0, 0, 0, 0, 0x44, 0x00, 0, 1, 0, 1, 0, 0, 0, 1], be(offset), be(payload.length));
  return Uint8Array.from([...ftyp, ...box('meta', [0, 0, 0, 0], hdlr, iinf, iloc), ...box('mdat', payload)]);
}
const PHOTO = { date: '2026:07:14 15:32:10', make: 'Apple', model: 'iPhone 15' };

describe('HEIC Pro photo dates', () => {
  test('reads the date taken and camera from a HEIC', () => {
    expect(readExif(heicExif(fakeHeic(dateExif(PHOTO))))).toEqual(PHOTO);
  });

  test('a HEIC without Exif, or not a HEIC at all, gives null', () => {
    expect(heicExif(new Uint8Array(readFileSync(resolve('test/fixtures/sample.heic'))))).toBeNull();
    expect(heicExif(new Uint8Array(64))).toBeNull();
    expect(readExif(new Uint8Array([1, 2, 3]))).toEqual({ date: '', make: '', model: '' });
  });

  test('names a file by its date taken, safe on Windows', () => {
    expect(dateName('2026:07:14 15:32:10', 'jpg')).toBe('2026-07-14_15-32-10.jpg');
    expect(dateName('', 'jpg')).toBe('');
  });

  test('the new Exif block holds the date and camera only, never a location', () => {
    const tiff = dateExif(PHOTO);
    expect(readExif(tiff)).toEqual(PHOTO);
    const text = Buffer.from(tiff).toString('latin1');
    expect(tiff.length).toBeLessThan(200);
    expect(text.includes('\x88\x25')).toBe(false); // the GPS pointer tag
  });

  test('puts the Exif block right after the JPG start marker, and leaves other files alone', () => {
    const jpg = Uint8Array.from([0xff, 0xd8, 0xff, 0xdb, 0, 4, 1, 2, 0xff, 0xd9]);
    const out = addExifToJpeg(jpg, dateExif(PHOTO));
    expect(Array.from(out.slice(0, 4))).toEqual([0xff, 0xd8, 0xff, 0xe1]);
    expect(Buffer.from(out.slice(6, 10)).toString('latin1')).toBe('Exif');
    expect(Array.from(out.slice(-8))).toEqual(Array.from(jpg.slice(2)));
    const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47]);
    expect(addExifToJpeg(png, dateExif(PHOTO))).toBe(png);
  });

  test('shrinks to the longest side and never enlarges', () => {
    expect(fitSize(4032, 3024, 2048)).toEqual({ width: 2048, height: 1536 });
    expect(fitSize(3024, 4032, 1600)).toEqual({ width: 1200, height: 1600 });
    expect(fitSize(800, 600, 2048)).toEqual({ width: 800, height: 600 });
    expect(fitSize(4032, 3024, 0)).toEqual({ width: 4032, height: 3024 });
  });

  test('both extensions carry the same license file', () => {
    expect(readFileSync(resolve('extension-heic/license.js'), 'utf8')).toBe(readFileSync(resolve('extension/license.js'), 'utf8'));
  });

  const zip = resolve('dist/heic-to-jpg-extension/stayfile-heic-to-jpg-0.1.0.zip');
  test.skipIf(!existsSync(zip))('with Pro off, the zips leave the Pro files out and the Pro section stays hidden', () => {
    expect(PRO_ENABLED).toBe(false);
    for (const z of [zip, zip.replace('.zip', '-firefox.zip')]) {
      const files = unzipSync(readFileSync(z));
      expect('pro.js' in files).toBe(true);
      for (const name of ['license.js', 'photo-date.js', 'pro-ui.js']) expect(name in files).toBe(false);
      expect(Buffer.from(files['convert.html']).toString()).toContain('<section id="pro" hidden>');
    }
  });
});
