import { describe, test, expect } from 'vitest';
// @ts-expect-error plain JS module without types
import { checkKey, checkKeyFor, PRO_ENABLED, POLAR_ORG_ID, BUY_URL } from '../extension/pro.js';

describe('Pro license keys', () => {
  test('holds our Polar organization and checkout link, with Pro off', () => {
    expect(PRO_ENABLED).toBe(false);
    expect(POLAR_ORG_ID).toBe('694b6b67-38cb-46b8-8661-975aef496af9');
    expect(BUY_URL).toBe('https://buy.polar.sh/polar_cl_ZQlnHSYKgEAdookHmn0KxEOxTlurKOP9ewrBR3B8krH');
  });

  test('an empty key never calls Polar', async () => {
    let called = 0;
    const fake = async () => { called++; return { ok: true, json: async () => ({ status: 'granted' }) }; };
    expect(await checkKey('', fake)).toBe(false);
    expect(await checkKey('   ', fake)).toBe(false);
    expect(called).toBe(0);
  });

  test('true only when Polar says granted', async () => {
    const fake = (status: string, ok = true) => async () => ({ ok, json: async () => ({ status }) });
    expect(await checkKeyFor('ABC', 'org_1', fake('granted'))).toBe(true);
    expect(await checkKeyFor('ABC', 'org_1', fake('revoked'))).toBe(false);
    expect(await checkKeyFor('ABC', 'org_1', fake('granted', false))).toBe(false);
    expect(await checkKeyFor('ABC', 'org_1', async () => { throw new Error('offline'); })).toBe(false);
    expect(await checkKeyFor('ABC', '', fake('granted'))).toBe(false);
  });

  test('sends the key and the organization ID', async () => {
    let body: { key?: string; organization_id?: string } = {};
    const fake = async (_url: string, init: { body: string }) => {
      body = JSON.parse(init.body);
      return { ok: true, json: async () => ({ status: 'granted' }) };
    };
    expect(await checkKeyFor(' ABC ', 'org_1', fake as never)).toBe(true);
    expect(body).toEqual({ key: 'ABC', organization_id: 'org_1' });
  });
});
