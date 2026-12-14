import { describe, test, expect } from 'vitest';
// @ts-expect-error plain JS module without types
import { PRO_ENABLED, PRO_PERMISSIONS } from '../extension/pro.js';

describe('Image saver Pro switch', () => {
  test('Pro is off, with the two Pro permissions ready', () => {
    expect(PRO_ENABLED).toBe(false);
    expect(PRO_PERMISSIONS).toEqual(['scripting', 'storage']);
  });
});
