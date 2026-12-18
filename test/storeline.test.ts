// The install line under a finished result: right browser, right listing, nothing elsewhere.
import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { browserOf, storeLine } from '../src/lib/storeline';
import { PAGES } from '../src/site';

const FF = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:146.0) Gecko/20100101 Firefox/146.0';
const FF_ANDROID = 'Mozilla/5.0 (Android 15; Mobile; rv:146.0) Gecko/146.0 Firefox/146.0';
const CHROME = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36';
const CHROMEBOOK = 'Mozilla/5.0 (X11; CrOS x86_64 16181.47.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36';
const CHROME_ANDROID = 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36';
const EDGE = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0';
const OPERA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 OPR/125.0.0.0';
const SAFARI = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.1 Safari/605.1.15';
const IPHONE_CHROME = 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/143.0 Mobile/15E148 Safari/604.1';

const HEIC_FF = 'https://addons.mozilla.org/firefox/addon/stayfile-heic-to-jpg/';
const HEIC_CH = 'https://chromewebstore.google.com/detail/eaopmonhchjgpacgfnpdldjmdniheegl';

describe('browserOf', () => {
  test('desktop Firefox and desktop Chrome only', () => {
    expect(browserOf(FF)).toBe('firefox');
    expect(browserOf(CHROME)).toBe('chrome');
    expect(browserOf(CHROMEBOOK)).toBe('chrome');
    for (const ua of [FF_ANDROID, CHROME_ANDROID, EDGE, OPERA, SAFARI, IPHONE_CHROME, '']) expect(browserOf(ua)).toBe(null);
  });
});

describe('storeLine', () => {
  test('the three HEIC tools link the HEIC listing for the browser in use', () => {
    for (const slug of ['heic-to-jpg', 'heic-to-png', 'heic-to-pdf']) {
      expect(PAGES.some((p) => p.slug === slug)).toBe(true);
      expect(storeLine(slug, FF)).toMatchObject({ href: HEIC_FF, link: 'add the extension to Firefox' });
      expect(storeLine(slug, CHROME)).toMatchObject({ href: HEIC_CH, link: 'add the extension to Chrome' });
      for (const ua of [EDGE, SAFARI, FF_ANDROID, CHROME_ANDROID]) expect(storeLine(slug, ua)).toBe(null);
    }
  });

  test('the three web image converters link the image saver listing', () => {
    for (const slug of ['webp-to-png', 'webp-to-jpg', 'avif-to-png']) {
      expect(storeLine(slug, FF)?.href).toBe('https://addons.mozilla.org/firefox/addon/stayfile-image-saver/');
      expect(storeLine(slug, CHROME)?.href).toBe('https://chromewebstore.google.com/detail/save-image-as-png-jpg-or/dpjnndohimbmgoigicnkfbjbcamoaacg');
      expect(storeLine(slug, EDGE)).toBe(null);
    }
  });

  test('other tools show nothing', () => {
    for (const slug of ['jpg-to-png', 'merge-pdf', 'compress-image']) {
      expect(storeLine(slug, FF)).toBe(null);
      expect(storeLine(slug, CHROME)).toBe(null);
    }
  });

  test('remove-exif-data shows nothing until the Photo Info listing URL is filled in', () => {
    const src = readFileSync('src/lib/storeline.ts', 'utf8');
    const live = /firefox: 'https:\/\/addons\.mozilla\.org\/firefox\/addon\/stayfile-photo-info\/'/.test(src);
    if (live) expect(storeLine('remove-exif-data', FF)?.href).toBe('https://addons.mozilla.org/firefox/addon/stayfile-photo-info/');
    else expect(storeLine('remove-exif-data', FF)).toBe(null);
    expect(storeLine('remove-exif-data', CHROME)).toBe(null);
  });

  test('the line is plain: no dashes, no hype words', () => {
    for (const slug of ['heic-to-jpg', 'remove-exif-data']) {
      const src = readFileSync('src/lib/storeline.ts', 'utf8');
      expect(src).not.toMatch(/[–—]|simply|seamless|official/i);
      void slug;
    }
  });
});

describe('done panel', () => {
  test('showDone adds the store line after the buttons', () => {
    const src = readFileSync('src/lib/done.ts', 'utf8');
    expect(src).toContain("import { storeLine } from './storeline';");
    expect(src).toContain('storeLine(o.slug, navigator.userAgent)');
  });
});
