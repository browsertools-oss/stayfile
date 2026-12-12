// Pro unlock for the Stayfile Image Saver. Our Polar org and $4 product exist (owner, 12-10-2026); Pro stays off until Polar can take payments.
// Turning Pro on: set PRO_ENABLED to true and raise the version in manifest.json. The two constants below are already filled.
// scripts/build-extension.mjs then adds the Pro permissions to the zip's manifest.
export const PRO_ENABLED = false;
export const POLAR_ORG_ID = '694b6b67-38cb-46b8-8661-975aef496af9'; // Polar org Stayfile, slug stayfile-app
export const BUY_URL = 'https://buy.polar.sh/polar_cl_ZQlnHSYKgEAdookHmn0KxEOxTlurKOP9ewrBR3B8krH'; // Stayfile Image Saver Pro, $4 one time
export const PRO_PERMISSIONS = ['scripting', 'storage'];
const VALIDATE = 'https://api.polar.sh/v1/customer-portal/license-keys/validate';

// True only when Polar says the key is granted for our organization. Never throws.
export async function checkKeyFor(key, orgId, fetchFn = fetch) {
  const k = String(key || '').trim();
  if (!k || !orgId) return false;
  try {
    const res = await fetchFn(VALIDATE, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ key: k, organization_id: orgId }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    return data?.status === 'granted';
  } catch {
    return false;
  }
}

export async function checkKey(key, fetchFn = fetch) {
  return checkKeyFor(key, POLAR_ORG_ID, fetchFn);
}

// Pro settings kept in chrome.storage.local. Defaults when nothing is saved yet.
export const DEFAULTS = { proValid: false, format: 'png', minSize: 100 };
