// Stayfile Photo Info: the plain functions behind the info page. extension-photo/exif.js is made from
// src/lib/exif.ts by `npm run build`, so run the build first; without it this file skips (a skip is not a pass).
import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

const built = existsSync('extension-photo/exif.js');

const u16le = (n: number) => [n & 0xff, (n >> 8) & 0xff];
const u32le = (n: number) => [n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >> 24) & 0xff];
const u16be = (n: number) => [(n >> 8) & 0xff, n & 0xff];
const ascii = (s: string) => Array.from(s, (c) => c.charCodeAt(0)).concat(0);
const pad4 = (v: number[]) => { const o = v.slice(); while (o.length < 4) o.push(0); return o; };
const entry = (tag: number, type: number, count: number, value: number[]) => [...u16le(tag), ...u16le(type), ...u32le(count), ...pad4(value)];

// A little-endian TIFF block: Make TestCam, Model T1, Orientation 6, date taken 2026:11:20 10:30:00, GPS 37.775 N 122.4194 W.
function makeTiff(): number[] {
  const make = ascii('TestCam');
  const date = ascii('2026:11:20 10:30:00');
  const IFD0_AT = 8, IFD0_SIZE = 2 + 5 * 12 + 4;
  const EXIF_AT = IFD0_AT + IFD0_SIZE, EXIF_SIZE = 2 + 12 + 4;
  const GPS_AT = EXIF_AT + EXIF_SIZE, GPS_SIZE = 2 + 4 * 12 + 4;
  const makeAt = GPS_AT + GPS_SIZE, dateAt = makeAt + make.length, latAt = dateAt + date.length, lonAt = latAt + 24;
  const ifd0 = [...u16le(5), ...entry(0x010f, 2, make.length, u32le(makeAt)), ...entry(0x0110, 2, 3, [0x54, 0x31, 0]),
    ...entry(0x0112, 3, 1, u16le(6)), ...entry(0x8769, 4, 1, u32le(EXIF_AT)), ...entry(0x8825, 4, 1, u32le(GPS_AT)), ...u32le(0)];
  const exif = [...u16le(1), ...entry(0x9003, 2, date.length, u32le(dateAt)), ...u32le(0)];
  const gps = [...u16le(4), ...entry(1, 2, 2, [0x4e, 0]), ...entry(2, 5, 3, u32le(latAt)), ...entry(3, 2, 2, [0x57, 0]), ...entry(4, 5, 3, u32le(lonAt)), ...u32le(0)];
  const lat = [...u32le(37), ...u32le(1), ...u32le(46), ...u32le(1), ...u32le(30), ...u32le(1)];
  const lon = [...u32le(122), ...u32le(1), ...u32le(25), ...u32le(1), ...u32le(10), ...u32le(1)];
  return [0x49, 0x49, ...u16le(42), ...u32le(IFD0_AT), ...ifd0, ...exif, ...gps, ...make, ...date, ...lat, ...lon];
}
const seg = (marker: number, payload: number[]) => [0xff, marker, ...u16be(payload.length + 2), ...payload];
const SCAN = [0xff, 0xda, ...u16be(8), 1, 1, 0, 0, 0x3f, 0, 0x12, 0x34, 0x56, 0x78, 0xff, 0xd9];
function makeJpeg(): Uint8Array {
  return new Uint8Array([0xff, 0xd8, ...seg(0xe1, [0x45, 0x78, 0x69, 0x66, 0, 0, ...makeTiff()]),
    ...seg(0xe1, ascii('http://ns.adobe.com/xap/1.0/').concat(ascii('<x:xmpmeta/>'))), ...seg(0xfe, ascii('a comment')), ...SCAN]);
}
const sameScan = (b: Uint8Array) => Array.from(b.slice(b.length - SCAN.length));

describe.skipIf(!built)('Photo Info functions', () => {
  test('exif.js is src/lib/exif.ts with the types taken out', () => {
    expect(readFileSync('extension-photo/exif.js', 'utf8')).toBe(stripTypeScriptTypes(readFileSync('src/lib/exif.ts', 'utf8')));
  });

  test('knows JPG, PNG and HEIC by their bytes', async () => {
    const { kind } = await import('../extension-photo/photo.js');
    expect(kind(makeJpeg())).toBe('jpg');
    expect(kind(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10, 0, 0]))).toBe('png');
    expect(kind(new Uint8Array([0, 0, 0, 24, ...ascii('ftypheic')]))).toBe('heic');
    expect(kind(new Uint8Array([1, 2, 3]))).toBe('');
  });

  test('rows show date, camera, location and size', async () => {
    const { readMeta, rows } = await import('../extension-photo/photo.js');
    const r = Object.fromEntries(rows(readMeta(makeJpeg()), { bytes: 3_000_000, width: 4032, height: 3024 }));
    expect(r['Date taken']).toBe('2026-11-20 10:30:00');
    expect(r['Camera']).toBe('TestCam T1');
    expect(r['Location']).toBe('Yes: 37.77500, -122.41944');
    expect(r['Size']).toBe('4032 x 3024 pixels');
    expect(r['File size']).toBe('2.9 MB');
    const none = Object.fromEntries(rows({ found: [] }));
    expect(none['Location']).toBe('None found');
    expect(none['Date taken']).toBe('Not recorded');
  });

  test('the copy without location keeps date, camera and rotation, and the picture bytes', async () => {
    const { withoutLocation, readMeta } = await import('../extension-photo/photo.js');
    const out = withoutLocation(makeJpeg());
    const m = readMeta(out);
    expect(m.gps).toBeUndefined();
    expect(m.taken).toBe('2026:11:20 10:30:00');
    expect(m.make).toBe('TestCam');
    expect(m.model).toBe('T1');
    expect(m.orientation).toBe(6);
    expect(new TextDecoder('latin1').decode(out)).not.toContain('xmpmeta');
    expect(sameScan(out)).toEqual(SCAN);
  });

  test('the copy with no metadata keeps only the rotation', async () => {
    const { withoutAll, readMeta } = await import('../extension-photo/photo.js');
    const m = readMeta(withoutAll(makeJpeg()));
    expect(m.gps).toBeUndefined();
    expect(m.taken).toBeUndefined();
    expect(m.make).toBeUndefined();
    expect(m.orientation).toBe(6);
  });

  test('a photo with nothing to keep gets no new block', async () => {
    const { withoutLocation, readMeta } = await import('../extension-photo/photo.js');
    const bare = new Uint8Array([0xff, 0xd8, ...SCAN]);
    expect(Array.from(withoutLocation(bare))).toEqual(Array.from(bare));
    expect(readMeta(bare).found).toEqual([]);
  });

  test('HEIC and other files get no copy', async () => {
    const { withoutLocation, withoutAll } = await import('../extension-photo/photo.js');
    expect(withoutLocation(new Uint8Array([0, 0, 0, 24, ...ascii('ftypheic')]))).toBeNull();
    expect(withoutAll(new Uint8Array([1, 2, 3]))).toBeNull();
  });

  test('copy names', async () => {
    const { copyName } = await import('../extension-photo/photo.js');
    expect(copyName('IMG_0042.JPG', 'no-location', 'jpg')).toBe('IMG_0042-no-location.jpg');
    expect(copyName('https://example.com/a/b/pic.jpeg?w=300', 'no-metadata', 'jpg')).toBe('pic-no-metadata.jpg');
    expect(copyName('', 'no-location', 'png')).toBe('photo-no-location.png');
  });

  test('license.js and zip.js are the same files as in the HEIC extension', () => {
    expect(readFileSync('extension-photo/license.js', 'utf8')).toBe(readFileSync('extension-heic/license.js', 'utf8'));
    expect(readFileSync('extension-photo/zip.js', 'utf8')).toBe(readFileSync('extension-heic/zip.js', 'utf8'));
  });

  test('Pro batch: every JPG without its location, other files skipped, names kept unique', async () => {
    const { batch } = await import('../extension-photo/pro-ui.js');
    const { readMeta } = await import('../extension-photo/photo.js');
    const jpg = makeJpeg();
    const r = await batch([new File([jpg], 'a.jpg'), new File([jpg], 'a.jpg'), new File([new Uint8Array([1, 2, 3])], 'notes.txt')]);
    expect(r.skipped).toBe(1);
    expect(r.files.map((f: { name: string }) => f.name)).toEqual(['a-no-location.jpg', 'a-no-location-2.jpg']);
    expect(readMeta(r.files[0].bytes).gps).toBeUndefined();
    expect(readMeta(r.files[0].bytes).taken).toBe('2026:11:20 10:30:00');
  });

  test('the zips hold 13 files while Pro is off: no license.js, pro-ui.js or zip.js', async () => {
    const { unzipSync } = await import('fflate');
    const version = JSON.parse(readFileSync('extension-photo/manifest.json', 'utf8')).version;
    for (const z of [`dist/photo-info-extension/stayfile-photo-info-${version}.zip`, `dist/photo-info-extension/stayfile-photo-info-${version}-firefox.zip`]) {
      const names = Object.keys(unzipSync(readFileSync(z))).sort();
      expect(names).toHaveLength(13);
      expect(names).toContain('exif.js');
      for (const pro of ['license.js', 'pro-ui.js', 'zip.js']) expect(names).not.toContain(pro);
    }
  });

  test('the background asks only for the site the image comes from', async () => {
    (globalThis as { chrome?: unknown }).chrome = { runtime: { onInstalled: { addListener() {} } }, contextMenus: { onClicked: { addListener() {} } }, action: { onClicked: { addListener() {} } } };
    const { originPattern } = await import('../extension-photo/background.js');
    expect(originPattern('https://cdn.example.com/a/b.jpg?x=1')).toBe('https://cdn.example.com/*');
    expect(originPattern('http://example.com:8080/p.png')).toBe('http://example.com/*');
    expect(originPattern('data:image/png;base64,AAAA')).toBe('');
    expect(originPattern('blob:https://example.com/123')).toBe('');
  });

  test('the clean Exif block holds only what it was given', async () => {
    const { cleanExif, addExifToJpeg } = await import('../extension-photo/exif-write.js');
    const { readMeta } = await import('../extension-photo/photo.js');
    const bare = new Uint8Array([0xff, 0xd8, ...SCAN]);
    const m = readMeta(addExifToJpeg(bare, cleanExif({ date: 'not a date', model: 'X' })));
    expect(m.model).toBe('X');
    expect(m.taken).toBeUndefined();
    expect(m.orientation).toBe(1);
  });
});
