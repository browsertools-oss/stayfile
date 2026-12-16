// Stayfile Pro license keys, checked with Polar. One $4 key unlocks Pro in every Stayfile extension.
// The same file is in extension/ and extension-heic/; test/extension-license.test.ts keeps the two copies identical.
export const POLAR_ORG_ID = '694b6b67-38cb-46b8-8661-975aef496af9'; // Polar org Stayfile, slug stayfile-app
export const BUY_URL = 'https://buy.polar.sh/polar_cl_ZQlnHSYKgEAdookHmn0KxEOxTlurKOP9ewrBR3B8krH'; // Stayfile Pro, $4 one time
const API = 'https://api.polar.sh/v1/customer-portal/license-keys/';

// Firefox asks the user before an add-on sends data out. A license key counts as authenticationInfo, which the
// Firefox zip declares as optional only when Pro is on. Call this first in the Check key click handler, before
// any await, so the browser sees the click. Chrome has no such step and gets true.
export function askToSendKey() {
  const b = globalThis.browser;
  if (!b?.permissions?.request || !b.runtime?.getBrowserInfo) return Promise.resolve(true);
  return b.permissions.request({ data_collection: ['authenticationInfo'] }).catch(() => false);
}

// POSTs to Polar. status 0 means no answer (offline). Never throws.
async function post(fetchFn, path, body) {
  try {
    const res = await fetchFn(API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    return { status: res.status, data: res.ok ? await res.json() : null };
  } catch {
    return { status: 0, data: null };
  }
}

// Unlocks Pro on this install. saved is what the last call returned ({} the first time).
// Activates the key once per install (Polar counts installs when the key has an activation limit),
// then validates with that activation. Returns { ok, key, activationId }: save all three.
export async function unlock(key, saved = {}, label = 'Stayfile', orgId = POLAR_ORG_ID, fetchFn = fetch) {
  const k = String(key || '').trim();
  const no = { ok: false, key: k, activationId: '' };
  if (!k || !orgId) return no;
  const validate = async (activationId) => {
    const body = { key: k, organization_id: orgId };
    if (activationId) body.activation_id = activationId;
    const r = await post(fetchFn, 'validate', body);
    return { granted: r.status === 200 && r.data?.status === 'granted', status: r.status };
  };
  if (saved.key === k && saved.activationId) {
    const v = await validate(saved.activationId);
    if (v.granted) return { ok: true, key: k, activationId: saved.activationId };
    if (v.status === 0) return { ...no, activationId: saved.activationId };
  }
  const a = await post(fetchFn, 'activate', { key: k, organization_id: orgId, label });
  if (a.status === 200 && a.data?.id) {
    const v = await validate(a.data.id);
    return v.granted ? { ok: true, key: k, activationId: a.data.id } : no;
  }
  // 403: this key has no activation limit, or every activation is used. Plain validation decides.
  if (a.status === 403) return { ...no, ok: (await validate('')).granted };
  return no;
}
