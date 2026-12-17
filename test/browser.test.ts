import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import { createServer, type Server } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import puppeteer, { type Browser, type Page } from 'puppeteer-core';
import { zipSync, strToU8 } from 'fflate';
import { PDFDocument, StandardFonts } from '@cantoo/pdf-lib';
import { recordFile } from './fit-helper';

const CHROME = '/usr/bin/google-chrome';
const DIST = resolve('dist');
const ready = existsSync(CHROME) && existsSync(join(DIST, 'index.html'));

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.xml': 'text/xml',
  '.txt': 'text/plain',
  '.woff2': 'font/woff2',
};

describe.skipIf(!ready)('real browser', () => {
  let server: Server;
  let browser: Browser;
  let base = '';
  let dir = '';

  beforeAll(async () => {
    server = createServer(async (req, res) => {
      try {
        const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
        let file = join(DIST, p);
        if (p.endsWith('/')) file = join(file, 'index.html');
        else if (!extname(p) && existsSync(file + '.html')) file = file + '.html';
        const body = await readFile(file);
        res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
        res.end(body);
      } catch {
        res.writeHead(404);
        res.end('not found');
      }
    });
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;
    base = `http://127.0.0.1:${port}`;
    browser = await puppeteer.launch({
      executablePath: CHROME,
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });

    dir = mkdtempSync(join(tmpdir(), 'stayfile-'));
    writeFileSync(join(dir, 'chat.txt'), '[20/11/2026, 14:05:09] Anna: Hello\n[20/11/2026, 14:06:00] Ben: Hi there\n');
    writeFileSync(join(dir, 'sample.csv'), 'name,zip\nAda,02134\nBob,07030\n');
    writeFileSync(join(dir, 'sample.fit'), recordFile());
    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    for (const line of ['Page one', 'Page two', 'Page three']) {
      const sheet = pdf.addPage([300, 400]);
      sheet.drawText(line, { x: 40, y: 340, size: 24, font });
    }
    const pdfBytes = await pdf.save();
    writeFileSync(join(dir, 'first.pdf'), pdfBytes);
    writeFileSync(join(dir, 'second.pdf'), pdfBytes);
    // A minimal JPEG holding an EXIF block with a camera name, enough for the metadata reader.
    const u16le = (n: number) => [n & 0xff, (n >> 8) & 0xff];
    const u16be = (n: number) => [(n >> 8) & 0xff, n & 0xff];
    const u32le = (n: number) => [n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >> 24) & 0xff];
    const make = [...'TestCam'].map((c) => c.charCodeAt(0)).concat(0);
    const tiff = [
      0x49, 0x49, ...u16le(42), ...u32le(8), // little endian, IFD0 at 8
      ...u16le(1),
      0x0f, 0x01, 2, 0, ...u32le(make.length), ...u32le(26),
      ...u32le(0),
      ...make,
    ];
    const app1 = [
      0xff, 0xe1, ...u16be(tiff.length + 8),
      ...[...'Exif'].map((c) => c.charCodeAt(0)), 0, 0,
      ...tiff,
    ];
    const sos = [0xff, 0xda, ...u16be(8), 0x01, 0x01, 0x00, 0x00, 0x3f, 0x00];
    writeFileSync(
      join(dir, 'keep-exif.jpg'),
      Buffer.from([0xff, 0xd8, ...app1, ...sos, 0x12, 0x34, 0x56, 0x78, 0xff, 0xd9]),
    );
    writeFileSync(
      join(dir, 'result.json'),
      JSON.stringify({
        name: 'Family',
        messages: [
          {
            id: 1,
            type: 'message',
            date: '2026-11-20T14:05:09',
            from: 'Anna',
            text: ['see ', { type: 'link', text: 'x.com' }],
          },
          { id: 2, type: 'message', date: '2026-11-20T14:06:00', from: 'Ben', text: 'ok' },
        ],
      }),
    );
    writeFileSync(
      join(dir, 'claims.json'),
      JSON.stringify({
        name: 'Family',
        messages: [
          { id: 1, type: 'message', date: '2026-11-20T14:05:09', from: 'Anna', text: 'Hello' },
          { id: 2, type: 'service', date: '2026-11-20T14:06:00', action: 'pin_message', actor: 'Ben' },
          {
            id: 3,
            type: 'message',
            date: '2026-11-20T14:07:00',
            from: 'Cara',
            text: '',
            photo: '(File not included. Change data exporting settings to download.)',
          },
        ],
      }),
    );
    writeFileSync(
      join(dir, 'account-export.json'),
      JSON.stringify({
        about: '',
        chats: {
          list: [
            {
              name: 'Alpha',
              type: 'personal_chat',
              messages: [
                { id: 1, type: 'message', date: '2026-11-20T10:00:00', from: 'Anna', text: 'one' },
                { id: 2, type: 'message', date: '2026-11-20T10:01:00', from: 'Ben', text: 'two' },
              ],
            },
            {
              name: 'Beta',
              type: 'personal_chat',
              messages: [
                { id: 1, type: 'message', date: '2026-11-21T10:00:00', from: 'Cara', text: 'a' },
                { id: 2, type: 'message', date: '2026-11-21T10:01:00', from: 'Dan', text: 'b' },
                { id: 3, type: 'message', date: '2026-11-21T10:02:00', from: 'Cara', text: 'c' },
              ],
            },
          ],
        },
      }),
    );
    // A single-pixel JPEG, enough for the photo preview to load.
    const jpeg = Buffer.from(
      '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==',
      'base64',
    );
    writeFileSync(
      join(dir, 'photo-export.zip'),
      zipSync({
        'ChatExport/result.json': strToU8(
          JSON.stringify({
            name: 'Family',
            type: 'personal_chat',
            messages: [
              {
                id: 1,
                type: 'message',
                date: '2026-11-20T14:05:09',
                from: 'Anna',
                text: 'look',
                photo: 'photos/photo_1.jpg',
              },
            ],
          }),
        ),
        'ChatExport/photos/photo_1.jpg': new Uint8Array(jpeg),
      }),
    );
  }, 60000);

  afterAll(async () => {
    await browser?.close();
    await new Promise((r) => server?.close(r));
  });

  async function openWith(slug: string, files: string[], ua?: string): Promise<{ page: Page; errors: string[] }> {
    const page = await browser.newPage();
    if (ua) await page.setUserAgent(ua);
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.goto(base + slug, { waitUntil: 'load' });
    const input = await page.$('#file');
    await input!.uploadFile(...files);
    return { page, errors };
  }

  test(
    '/whatsapp-chat-to-excel/ reads a chat text file',
    async () => {
      const { page, errors } = await openWith('/whatsapp-chat-to-excel/', [join(dir, 'chat.txt')]);
      try {
        await page.waitForFunction(
          () => {
            const e = document.getElementById('err');
            const b = document.getElementById('xlsx') as HTMLButtonElement | null;
            return (e && !e.hidden) || (b && !b.disabled);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        const summary = await page.$eval('#summary', (e) => e.textContent ?? '');
        expect(summary).toContain('2 messages');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test(
    '/whatsapp-chat-to-pdf/ builds the printable chat',
    async () => {
      const { page, errors } = await openWith('/whatsapp-chat-to-pdf/', [join(dir, 'chat.txt')]);
      try {
        await page.waitForFunction(
          () => {
            const e = document.getElementById('err');
            const b = document.getElementById('print') as HTMLButtonElement | null;
            return (e && !e.hidden) || (b && !b.disabled);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        const shown = await page.$eval(
          '#chat-print',
          (e) => !(e as HTMLElement).hidden && (e.textContent ?? '').includes('Hi there'),
        );
        expect(shown).toBe(true);
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test.skipIf(!existsSync(join(DIST, 'telegram-chat-to-excel/index.html')))(
    '/telegram-chat-to-excel/ reads a result.json',
    async () => {
      const { page, errors } = await openWith('/telegram-chat-to-excel/', [join(dir, 'result.json')]);
      try {
        await page.waitForFunction(
          () => {
            const e = document.getElementById('err');
            const b = document.getElementById('xlsx') as HTMLButtonElement | null;
            return (e && !e.hidden) || (b && !b.disabled);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        const summary = await page.$eval('#summary', (e) => e.textContent ?? '');
        expect(summary).toContain('2 messages');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test.skipIf(!existsSync(join(DIST, 'telegram-chat-to-excel/index.html')))(
    '/telegram-chat-to-excel/ asks which chat a full account export holds',
    async () => {
      const { page, errors } = await openWith('/telegram-chat-to-excel/', [join(dir, 'account-export.json')]);
      try {
        await page.waitForFunction(
          () => {
            const w = document.getElementById('pickWrap');
            const e = document.getElementById('err');
            return (w && !w.hidden) || (e && !e.hidden);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        expect(await page.$eval('#pickWrap', (e) => !(e as HTMLElement).hidden)).toBe(true);
        const options = await page.$$eval('#chatPick option', (os) =>
          os.map((o) => (o.textContent ?? '').trim()),
        );
        expect(options).toEqual(['Alpha (2 messages)', 'Beta (3 messages)']);
        await page.select('#chatPick', '1');
        await page.waitForFunction(
          () => {
            const s = document.getElementById('summary');
            const b = document.getElementById('xlsx') as HTMLButtonElement | null;
            return !!s && (s.textContent ?? '').includes('3 messages') && !!b && !b.disabled;
          },
          { timeout: 20000 },
        );
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test.skipIf(!existsSync(join(DIST, 'telegram-chat-to-excel/index.html')))(
    '/telegram-chat-to-excel/ reads result.json from a zipped export',
    async () => {
      const { page, errors } = await openWith('/telegram-chat-to-excel/', [join(dir, 'photo-export.zip')]);
      try {
        await page.waitForFunction(
          () => {
            const e = document.getElementById('err');
            const b = document.getElementById('xlsx') as HTMLButtonElement | null;
            return (e && !e.hidden) || (b && !b.disabled);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        const summary = await page.$eval('#summary', (e) => e.textContent ?? '');
        expect(summary).toContain('1 message from 1 person');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test.skipIf(!existsSync(join(DIST, 'telegram-chat-to-excel/index.html')))(
    '/telegram-chat-to-excel/ builds and saves the workbook',
    async () => {
      const { page, errors } = await openWith('/telegram-chat-to-excel/', [join(dir, 'result.json')]);
      try {
        await page.waitForFunction(
          () => {
            const b = document.getElementById('xlsx') as HTMLButtonElement | null;
            return !!b && !b.disabled;
          },
          { timeout: 20000 },
        );
        await page.click('#xlsx');
        await page.waitForFunction(
          () => {
            const d = document.getElementById('done');
            return !!d && !d.hidden;
          },
          { timeout: 30000 },
        );
        const status = await page.$eval('#status', (e) => e.textContent ?? '');
        expect(status).toContain('.xlsx');
        const doneText = await page.$eval('#done', (e) => e.textContent ?? '');
        expect(doneText).toContain('Make a printable PDF');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  /** Wait until the page has listed n files; the action button can be live before parsing ends. */
  async function waitForFiles(page: Page, n: number) {
    await page.waitForFunction(
      (count) => document.querySelectorAll('#list li').length >= count,
      { timeout: 20000 },
      n,
    );
  }

  async function clickRun(page: Page, label: string) {
    const clicked = await page.evaluate((wanted) => {
      const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-run], #go')];
      const btn =
        buttons.find((b) => (b.textContent ?? '').includes(wanted)) ?? buttons.find((b) => b.id === 'go');
      if (!btn) return false;
      btn.click();
      return true;
    }, label);
    expect(clicked).toBe(true);
    await page.waitForFunction(
      () => {
        const d = document.getElementById('done');
        const e = document.getElementById('err');
        return (d && !d.hidden) || (e && !e.hidden);
      },
      { timeout: 60000 },
    );
    const errText = await page.$eval('#err', (e) => ((e as HTMLElement).hidden ? '' : (e.textContent ?? '')));
    expect(errText).toBe('');
    expect(await page.$eval('#done', (e) => !(e as HTMLElement).hidden)).toBe(true);
  }

  test(
    '/csv-to-excel/ converts a CSV to a workbook',
    async () => {
      const { page, errors } = await openWith('/csv-to-excel/', [join(dir, 'sample.csv')]);
      try {
        await waitForFiles(page, 1);
        await clickRun(page, 'Download');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test(
    '/merge-pdf/ starts with the action button disabled',
    async () => {
      const page = await browser.newPage();
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(String(e)));
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text());
      });
      try {
        await page.goto(base + '/merge-pdf/', { waitUntil: 'load' });
        const disabled = await page.$$eval('[data-run]', (buttons) =>
          buttons.every((b) => (b as HTMLButtonElement).disabled),
        );
        expect(disabled).toBe(true);
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  // A 4x4 GIF with two frames, red then blue. Each pixel follows a clear code, so every code is 3 bits.
  function twoFrameGif(): Buffer {
    const frame = (color: number) => {
      const codes: number[] = [];
      for (let i = 0; i < 16; i++) codes.push(4, color);
      codes.push(5);
      const bytes: number[] = [];
      let acc = 0;
      let bits = 0;
      for (const c of codes) {
        acc |= c << bits;
        bits += 3;
        while (bits >= 8) { bytes.push(acc & 0xff); acc >>= 8; bits -= 8; }
      }
      if (bits) bytes.push(acc & 0xff);
      return [0x21, 0xf9, 4, 0x04, 10, 0, 0, 0, 0x2c, 0, 0, 0, 0, 4, 0, 4, 0, 0, 2, bytes.length, ...bytes, 0];
    };
    const head = [...Buffer.from('GIF89a'), 4, 0, 4, 0, 0x81, 0, 0, 255, 0, 0, 0, 0, 255, 0, 0, 0, 255, 255, 255];
    return Buffer.from([...head, ...frame(0), ...frame(1), 0x3b]);
  }

  test.skipIf(!existsSync(join(DIST, 'gif-to-pdf/index.html')))(
    '/gif-to-pdf/ puts every frame on its own page when asked',
    async () => {
      writeFileSync(join(dir, 'two-frames.gif'), twoFrameGif());
      const { page, errors } = await openWith('/gif-to-pdf/', [join(dir, 'two-frames.gif')]);
      try {
        await waitForFiles(page, 1);
        expect(await page.$eval('#framesWrap', (el) => (el as HTMLElement).hidden)).toBe(false);
        await page.click('#frames');
        await clickRun(page, 'Make PDF');
        expect(await page.$eval('#done', (el) => el.textContent ?? '')).toContain('2-page PDF');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test.skipIf(!existsSync(join(DIST, 'gif-to-pdf/index.html')))(
    '/gif-to-pdf/ keeps the first frame by default',
    async () => {
      writeFileSync(join(dir, 'two-frames.gif'), twoFrameGif());
      const { page, errors } = await openWith('/gif-to-pdf/', [join(dir, 'two-frames.gif')]);
      try {
        await waitForFiles(page, 1);
        await clickRun(page, 'Make PDF');
        expect(await page.$eval('#done', (el) => el.textContent ?? '')).toContain('1-page PDF');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test(
    '/merge-pdf/ merges two PDFs',
    async () => {
      const { page, errors } = await openWith('/merge-pdf/', [join(dir, 'first.pdf'), join(dir, 'second.pdf')]);
      try {
        await waitForFiles(page, 2);
        await clickRun(page, 'Merge PDFs');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test.skipIf(!existsSync(join(DIST, 'telegram-chat-to-pdf/index.html')))(
    '/telegram-chat-to-pdf/ builds the printable chat',
    async () => {
      const { page, errors } = await openWith('/telegram-chat-to-pdf/', [join(dir, 'result.json')]);
      try {
        await page.waitForFunction(
          () => {
            const e = document.getElementById('err');
            const b = document.getElementById('print') as HTMLButtonElement | null;
            return (e && !e.hidden) || (b && !b.disabled);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        const shown = await page.$eval(
          '#chat-print',
          (e) => !(e as HTMLElement).hidden && (e.textContent ?? '').includes('see x.com'),
        );
        expect(shown).toBe(true);
        const printed = await page.$eval('#chat-print', (e) => e.textContent ?? '');
        expect(printed).toContain('SHA-256 of result.json:');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test.skipIf(!existsSync(join(DIST, 'telegram-chat-to-pdf/index.html')))(
    '/telegram-chat-to-pdf/ shows a photo from the zipped export folder',
    async () => {
      const { page, errors } = await openWith('/telegram-chat-to-pdf/', [join(dir, 'photo-export.zip')]);
      try {
        await page.waitForFunction(
          () => {
            const e = document.getElementById('err');
            const b = document.getElementById('print') as HTMLButtonElement | null;
            return (e && !e.hidden) || (b && !b.disabled);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        const photo = await page.$eval('#chat-print', (e) =>
          [...e.querySelectorAll('img')].some((img) => (img.alt ?? '').includes('photo_1.jpg')),
        );
        expect(photo).toBe(true);
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test.skipIf(!existsSync(join(DIST, 'telegram-chat-to-pdf/index.html')))(
    '/telegram-chat-to-pdf/ hides service lines until asked and names missing media',
    async () => {
      const { page, errors } = await openWith('/telegram-chat-to-pdf/', [join(dir, 'claims.json')]);
      try {
        await page.waitForFunction(
          () => {
            const e = document.getElementById('err');
            const b = document.getElementById('print') as HTMLButtonElement | null;
            return (e && !e.hidden) || (b && !b.disabled);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        const printed = await page.$eval('#chat-print', (e) => e.textContent ?? '');
        expect(printed).toContain('Hello');
        expect(printed).toContain('photo not included in the export');
        expect(printed).not.toContain('pinned a message');
        await page.click('#sysPrint');
        await page.waitForFunction(
          () => (document.getElementById('chat-print')?.textContent ?? '').includes('pinned a message'),
          { timeout: 20000 },
        );
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test.skipIf(!existsSync(join(DIST, 'telegram-chat-to-pdf/index.html')))(
    '/telegram-chat-to-pdf/ asks which chat a full account export holds',
    async () => {
      const { page, errors } = await openWith('/telegram-chat-to-pdf/', [join(dir, 'account-export.json')]);
      try {
        await page.waitForFunction(
          () => {
            const w = document.getElementById('pickWrap');
            const e = document.getElementById('err');
            return (w && !w.hidden) || (e && !e.hidden);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        expect(await page.$eval('#pickWrap', (e) => !(e as HTMLElement).hidden)).toBe(true);
        const options = await page.$$eval('#chatPick option', (os) =>
          os.map((o) => (o.textContent ?? '').trim()),
        );
        expect(options).toEqual(['Alpha (2 messages)', 'Beta (3 messages)']);
        await page.select('#chatPick', '1');
        await page.waitForFunction(
          () => {
            const s = document.getElementById('summary');
            const b = document.getElementById('print') as HTMLButtonElement | null;
            return !!s && (s.textContent ?? '').includes('3 messages') && !!b && !b.disabled;
          },
          { timeout: 20000 },
        );
        const printText = await page.$eval('#chat-print', (e) => e.textContent ?? '');
        expect(printText).toContain('Telegram chat with Beta');
        expect(printText).toContain('3 messages');
        expect(printText).toContain('Cara');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test(
    '/heic-to-jpg/ converts the sample HEIC',
    async () => {
      const { page, errors } = await openWith('/heic-to-jpg/', [resolve('test/fixtures/sample.heic')]);
      try {
        await page.waitForFunction(
          () => {
            const e = document.getElementById('err');
            const b = document.getElementById('go') as HTMLButtonElement | null;
            return (e && !e.hidden) || (b && !b.disabled);
          },
          { timeout: 20000 },
        );
        expect(await page.$eval('#err', (e) => (e as HTMLElement).hidden)).toBe(true);
        await clickRun(page, 'Save');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  for (const [name, ua, want] of [
    ['Firefox', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:146.0) Gecko/20100101 Firefox/146.0', 'addons.mozilla.org/firefox/addon/stayfile-heic-to-jpg/'],
    ['Chrome', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', 'chromewebstore.google.com/detail/eaopmonhchjgpacgfnpdldjmdniheegl'],
    ['Edge', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0', ''],
  ] as const) {
    test(
      `/heic-to-jpg/ install line after a conversion in ${name}`,
      async () => {
        const { page, errors } = await openWith('/heic-to-jpg/', [resolve('test/fixtures/sample.heic')], ua);
        try {
          await page.waitForFunction(() => !(document.getElementById('go') as HTMLButtonElement | null)?.disabled, { timeout: 20000 });
          expect(await page.$('#done .done-ext')).toBe(null);
          await clickRun(page, 'Save');
          const href = await page.evaluate(() => document.querySelector<HTMLAnchorElement>('#done .done-ext a')?.href ?? '');
          if (want) expect(href).toContain(want);
          else expect(href).toBe('');
          expect(errors).toEqual([]);
        } finally {
          await page.close();
        }
      },
      60000,
    );
  }

  test(
    '/remove-exif-data/ saves a copy without the EXIF block',
    async () => {
      const { page, errors } = await openWith('/remove-exif-data/', [join(dir, 'keep-exif.jpg')]);
      try {
        await waitForFiles(page, 1);
        await clickRun(page, 'Save');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  test(
    '/fit-to-gpx/ converts a FIT file to GPX',
    async () => {
      const { page, errors } = await openWith('/fit-to-gpx/', [join(dir, 'sample.fit')]);
      try {
        await waitForFiles(page, 1);
        await clickRun(page, 'Convert to GPX');
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60000,
  );
});
