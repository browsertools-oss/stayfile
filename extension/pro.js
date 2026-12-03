// Pro unlock for the Stayfile Image Saver. Off until the owner creates the Polar product.
export const PRO_ENABLED = false;
export const POLAR_ORG_ID = ''; // the owner's Polar organization ID, filled in for 0.2.0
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
