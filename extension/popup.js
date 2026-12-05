// Shows the one Pro line in the popup when Pro is switched on.
import { PRO_ENABLED } from './pro.js';

if (PRO_ENABLED) document.getElementById('pro').hidden = false;

// The store listing address, filled in when the owner has one. Empty keeps the rate line hidden.
const RATE_URL = '';
if (RATE_URL) {
  document.getElementById('rateLink').href = RATE_URL;
  document.getElementById('rate').hidden = false;
}
