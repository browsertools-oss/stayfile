// HEIC decoding with the bundled libheif (LGPL-3.0, unmodified, in vendor/). Nothing is fetched from the internet.
let lib;
export function loadLib() {
  lib ??= import('./vendor/libheif-bundle.js').then(async (m) => {
    const mod = m.default();
    await mod.ready;
    return mod;
  });
  lib.catch(() => (lib = undefined));
  return lib;
}

export function isHeic(file) {
  return /^image\/hei[cf]/i.test(file.type || '') || /\.(heic|heif)$/i.test(file.name || '');
}

// IMG_0042.HEIC and jpg give IMG_0042.jpg.
export function outName(name, ext) {
  const base = String(name || '').replace(/\.[^./]*$/, '') || 'photo';
  return `${base}.${ext}`;
}

// The primary image as RGBA pixels. Same logic as src/lib/heic.ts.
export function decodeHeic(mod, bytes) {
  let images;
  try { images = new mod.HeifDecoder().decode(bytes); } catch { images = []; }
  if (!images.length) return Promise.reject(new Error('This HEIC file could not be read. It may be damaged.'));
  const img = images[0];
  const width = img.get_width(), height = img.get_height();
  const out = { data: new Uint8ClampedArray(width * height * 4), width, height };
  return new Promise((resolve, reject) => {
    img.display(out, (r) => {
      images.forEach((i) => i.free?.());
      r ? resolve(out) : reject(new Error('This HEIC file could not be decoded.'));
    });
  });
}

// type is image/jpeg, image/png or image/webp. JPG gets a white background under any transparent pixel.
export async function encode(px, type, quality) {
  const c = new OffscreenCanvas(px.width, px.height);
  const x = c.getContext('2d');
  x.putImageData(new ImageData(px.data, px.width, px.height), 0, 0);
  if (type === 'image/jpeg') {
    x.globalCompositeOperation = 'destination-over';
    x.fillStyle = '#fff';
    x.fillRect(0, 0, px.width, px.height);
  }
  return c.convertToBlob({ type, quality });
}
