// One short install line under a finished result, only in the browser the add-on is for.
// Desktop Firefox gets the Firefox Add-ons link, desktop Chrome the Chrome Web Store link.
// Every other browser (Edge, Opera, Safari, phones) gets nothing.

export type Browser = 'firefox' | 'chrome' | null;

export function browserOf(ua: string): Browser {
  if (/Android|Mobile|iPhone|iPad/i.test(ua)) return null;
  if (/Firefox\//.test(ua) && !/Seamonkey\//i.test(ua)) return 'firefox';
  if (/Chrome\//.test(ua) && !/Edg\/|OPR\/|SamsungBrowser\/|YaBrowser\/|Vivaldi\//.test(ua)) return 'chrome';
  return null;
}

type Listing = { text: string; label: string; page: string; firefox: string; chrome: string };

const HEIC: Listing = {
  text: 'Converting iPhone photos often? The Stayfile HEIC to JPG extension does this offline from the toolbar:',
  label: 'add it to',
  page: '/heic-to-jpg-extension/',
  firefox: 'https://addons.mozilla.org/firefox/addon/stayfile-heic-to-jpg/',
  chrome: 'https://chromewebstore.google.com/detail/eaopmonhchjgpacgfnpdldjmdniheegl'
};

// Photo Info: set firefox to its listing URL only the day the boss confirms it is public.
const PHOTO_INFO: Listing = {
  text: 'Check photos on web pages too: the Stayfile Photo Info add-on shows the date, camera and location from the right-click menu:',
  label: 'add it to',
  page: '/photo-info-extension/',
  firefox: '',
  chrome: ''
};

const IMAGE_SAVER: Listing = {
  text: 'Saving pictures from web pages often? The Stayfile Image Saver extension saves any image as PNG or JPG from the right-click menu:',
  label: 'add it to',
  page: '/image-saver/',
  firefox: 'https://addons.mozilla.org/firefox/addon/stayfile-image-saver/',
  chrome: 'https://chromewebstore.google.com/detail/save-image-as-png-jpg-or/dpjnndohimbmgoigicnkfbjbcamoaacg'
};

const LINES: Record<string, Listing> = {
  'webp-to-png': IMAGE_SAVER,
  'webp-to-jpg': IMAGE_SAVER,
  'avif-to-png': IMAGE_SAVER,
  'heic-to-jpg': HEIC,
  'heic-to-png': HEIC,
  'heic-to-pdf': HEIC,
  'remove-exif-data': PHOTO_INFO
};

export function storeLine(slug: string, ua: string): { text: string; href: string; link: string } | null {
  const l = LINES[slug];
  const b = browserOf(ua);
  if (!l || !b || !l[b]) return null;
  return { text: l.text, href: l[b], link: `${l.label} ${b === 'firefox' ? 'Firefox' : 'Chrome'}` };
}
