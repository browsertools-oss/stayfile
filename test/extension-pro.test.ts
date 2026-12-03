import { describe, test, expect } from 'vitest';
// @ts-expect-error plain JS module without types
import { checkKey, checkKeyFor } from '../extension/pro.js';

describe('Pro license keys', () => {
  test('stays off until the owner fills in the organization ID', async () => {
    let called = 0;
    const fake = async () => { called++; return { ok: true, json: async () => ({ status: 'granted' }) }; };
    expect(await checkKey('ABC', fake)).toBe(false);
    expect(called).toBe(0);
    expect(await checkKey('', fake)).toBe(false);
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
