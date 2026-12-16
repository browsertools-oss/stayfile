// Firefox asks before an add-on sends a license key out (authenticationInfo). askToSendKey is that step.
import { describe, test, expect, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
// @ts-expect-error plain JS module without types
import { askToSendKey } from '../extension/license.js';

const g = globalThis as { browser?: unknown };
afterEach(() => { delete g.browser; });

describe('asking Firefox before the key is sent', () => {
  test('Chrome has no such step: true, nothing asked', async () => {
    expect(await askToSendKey()).toBe(true);
  });

  test('Firefox: asks for authenticationInfo and passes on the answer', async () => {
    const asked: unknown[] = [];
    g.browser = { runtime: { getBrowserInfo() {} }, permissions: { request: async (p: unknown) => { asked.push(p); return false; } } };
    expect(await askToSendKey()).toBe(false);
    expect(asked).toEqual([{ data_collection: ['authenticationInfo'] }]);
    g.browser = { runtime: { getBrowserInfo() {} }, permissions: { request: async () => true } };
    expect(await askToSendKey()).toBe(true);
  });

  test('Firefox refusing the request (Pro off, nothing declared) gives false, not an error', async () => {
    g.browser = { runtime: { getBrowserInfo() {} }, permissions: { request: async () => { throw new Error('undeclared'); } } };
    expect(await askToSendKey()).toBe(false);
  });

  test('every extension has the same license.js', () => {
    const a = readFileSync('extension/license.js', 'utf8');
    expect(readFileSync('extension-heic/license.js', 'utf8')).toBe(a);
    expect(readFileSync('extension-photo/license.js', 'utf8')).toBe(a);
  });

  test('each Check key handler asks first, before anything else', () => {
    for (const f of ['extension/pro-page.js', 'extension-heic/pro-ui.js', 'extension-photo/pro-ui.js']) {
      const s = readFileSync(f, 'utf8');
      expect(s, f).toMatch(/addEventListener\('click', async \(\) => \{\s*if \(!\(await askToSendKey\(\)\)\)/);
    }
  });
});
