import { describe, test, expect } from 'vitest';
import { unzipSync, strFromU8 } from 'fflate';
// @ts-expect-error plain JS module without types
import { makeZip, crc32, uniqueName } from '../extension/zip.js';

describe('extension zip writer', () => {
  test('crc32 matches the known value', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926);
  });
  test('writes a zip any unzip tool reads', () => {
    const a = new TextEncoder().encode('hello');
    const b = new Uint8Array(70000).map((_, i) => i % 251);
    const out = unzipSync(makeZip([{ name: 'a.txt', bytes: a }, { name: 'café.png', bytes: b }]));
    expect(Object.keys(out)).toEqual(['a.txt', 'café.png']);
    expect(strFromU8(out['a.txt'])).toBe('hello');
    expect(out['café.png']).toEqual(b);
  });
  test('an empty list is still a valid zip', () => {
    expect(Object.keys(unzipSync(makeZip([])))).toEqual([]);
  });
  test('unique names', () => {
    const used = new Set<string>();
    expect(['p.png', 'p.png', 'p.png', 'q.jpg'].map((n) => uniqueName(n, used))).toEqual(['p.png', 'p-2.png', 'p-3.png', 'q.jpg']);
  });
});
