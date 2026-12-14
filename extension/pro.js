// Pro switch for the Stayfile Image Saver. Our Polar org and $4 product exist (owner, 12-10-2026); Pro stays off until Polar can take payments.
// Turning Pro on: set PRO_ENABLED to true and raise the version in manifest.json. The key check is in license.js.
// scripts/build-extension.mjs then adds the Pro permissions, the Pro page and license.js to the zip.
export const PRO_ENABLED = false;
export const PRO_PERMISSIONS = ['scripting', 'storage'];

// Pro settings kept in chrome.storage.local. Defaults when nothing is saved yet.
export const DEFAULTS = { proValid: false, format: 'png', minSize: 100 };
