// For Pro in 0.2.0: runs inside the page through chrome.scripting.executeScript.
// Returns the unique absolute addresses of the images at least minSize wide and tall.
export function collectImages(minSize) {
  const seen = new Set();
  const out = [];
  for (const img of document.images) {
    const src = img.currentSrc || img.src;
    if (!src || !/^https?:\/\//i.test(src)) continue;
    if (img.naturalWidth < minSize || img.naturalHeight < minSize) continue;
    if (seen.has(src)) continue;
    seen.add(src);
    out.push(src);
  }
  return out;
}
