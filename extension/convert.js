// Image conversion for the Stayfile Image Saver. Runs in the extension's service worker.
export const FORMATS = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };

// A file name from the image address: "https://x.com/a/photo.webp?w=2" with "png" gives "photo.png".
export function fileName(src, fmt) {
  let base = 'image';
  try {
    const u = new URL(src);
    if (u.protocol === 'http:' || u.protocol === 'https:') {
      const last = decodeURIComponent(u.pathname.split('/').pop() || '');
      const stem = last.replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[^\w.-]+/g, '-').replace(/^[-.]+|[-.]+$/g, '').slice(0, 80);
      if (stem) base = stem;
    }
  } catch {
    // keep "image"
  }
  return `${base}.${fmt}`;
}

// Decode any image Chrome can read and encode it as png, jpg or webp. JPG has no transparency, so it gets a white background.
export async function convertBlob(blob, fmt) {
  const bmp = await createImageBitmap(blob);
  const canvas = new OffscreenCanvas(bmp.width, bmp.height);
  const ctx = canvas.getContext('2d');
  if (fmt === 'jpg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(bmp, 0, 0);
  bmp.close();
  return canvas.convertToBlob(fmt === 'png' ? { type: FORMATS.png } : { type: FORMATS[fmt], quality: 0.92 });
}

// The downloads API needs a URL; a service worker has no URL.createObjectURL, so use a data URL.
export async function blobToDataUrl(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return `data:${blob.type};base64,${btoa(s)}`;
}
