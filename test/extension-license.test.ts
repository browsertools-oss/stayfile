import { describe, test, expect } from 'vitest';
// @ts-expect-error plain JS module without types
import { unlock, POLAR_ORG_ID, BUY_URL } from '../extension/license.js';

type Answer = [number, unknown] | 'offline';
// A stand-in for Polar. routes answers per endpoint (activate or validate); calls records each endpoint and body.
function polar(routes: Record<string, (body: Record<string, string>) => Answer>, calls: [string, Record<string, string>][]) {
  return async (url: string, init: { body: string }) => {
    const path = url.split('/').pop() as string;
    const body = JSON.parse(init.body);
    calls.push([path, body]);
    const a = routes[path](body);
    if (a === 'offline') throw new Error('offline');
    return { ok: a[0] === 200, status: a[0], json: async () => a[1] };
  };
}
const grantedFor = (id: string) => (b: Record<string, string>): Answer => (b.activation_id === id ? [200, { status: 'granted' }] : [404, null]);

describe('Stayfile Pro license key', () => {
  test('holds our Polar organization and checkout link', () => {
    expect(POLAR_ORG_ID).toBe('694b6b67-38cb-46b8-8661-975aef496af9');
    expect(BUY_URL).toBe('https://buy.polar.sh/polar_cl_ZQlnHSYKgEAdookHmn0KxEOxTlurKOP9ewrBR3B8krH');
  });

  test('first unlock activates this install, then validates with that activation', async () => {
    const calls: [string, Record<string, string>][] = [];
    const r = await unlock(' KEY ', {}, 'Stayfile test', 'org_1', polar({ activate: () => [200, { id: 'act1' }], validate: grantedFor('act1') }, calls));
    expect(r).toEqual({ ok: true, key: 'KEY', activationId: 'act1' });
    expect(calls.map((c) => c[0])).toEqual(['activate', 'validate']);
    expect(calls[0][1]).toEqual({ key: 'KEY', organization_id: 'org_1', label: 'Stayfile test' });
    expect(calls[1][1]).toEqual({ key: 'KEY', organization_id: 'org_1', activation_id: 'act1' });
  });

  test('a saved activation is reused, so no second activation is spent', async () => {
    const calls: [string, Record<string, string>][] = [];
    const r = await unlock('KEY', { key: 'KEY', activationId: 'act1' }, 'x', 'org_1', polar({ activate: () => [200, { id: 'act2' }], validate: grantedFor('act1') }, calls));
    expect(r).toEqual({ ok: true, key: 'KEY', activationId: 'act1' });
    expect(calls.map((c) => c[0])).toEqual(['validate']);
  });

  test('a key without activations (Polar answers 403) falls back to a plain check', async () => {
    const calls: [string, Record<string, string>][] = [];
    const r = await unlock('KEY', {}, 'x', 'org_1', polar({ activate: () => [403, null], validate: () => [200, { status: 'granted' }] }, calls));
    expect(r).toEqual({ ok: true, key: 'KEY', activationId: '' });
    expect(calls[1][1]).toEqual({ key: 'KEY', organization_id: 'org_1' });
  });

  test('an unknown key is refused', async () => {
    const calls: [string, Record<string, string>][] = [];
    const r = await unlock('NOPE', {}, 'x', 'org_1', polar({ activate: () => [404, null], validate: () => [200, { status: 'granted' }] }, calls));
    expect(r.ok).toBe(false);
    expect(calls.map((c) => c[0])).toEqual(['activate']);
  });

  test('offline with a saved activation: not unlocked now, activation kept, nothing new activated', async () => {
    const calls: [string, Record<string, string>][] = [];
    const r = await unlock('KEY', { key: 'KEY', activationId: 'act1' }, 'x', 'org_1', polar({ activate: () => [200, { id: 'act2' }], validate: () => 'offline' }, calls));
    expect(r).toEqual({ ok: false, key: 'KEY', activationId: 'act1' });
    expect(calls.map((c) => c[0])).toEqual(['validate']);
  });

  test('an empty key never calls Polar', async () => {
    const calls: [string, Record<string, string>][] = [];
    const fake = polar({ activate: () => [200, { id: 'a' }], validate: () => [200, { status: 'granted' }] }, calls);
    expect((await unlock('', {}, 'x', 'org_1', fake)).ok).toBe(false);
    expect((await unlock('   ', {}, 'x', 'org_1', fake)).ok).toBe(false);
    expect(calls).toHaveLength(0);
  });
});
