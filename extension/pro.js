// Pro unlock for the Stayfile Image Saver. Off until the owner creates the Polar product.
// Turning Pro on: set PRO_ENABLED to true, fill POLAR_ORG_ID and BUY_URL, raise the version in manifest.json.
// scripts/build-extension.mjs then adds the Pro permissions to the zip's manifest.
export const PRO_ENABLED = false;
export const POLAR_ORG_ID = ''; // the owner's Polar organization ID
export const BUY_URL = ''; // the Polar checkout link for the $4 product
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
