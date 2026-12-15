/**
 * Script de una sola vez (NO forma parte del build).
 * Genera la imagen Open Graph 1200x630 y los iconos (favicon.ico, icon-192/512).
 * Uso: node scripts/generate-seo-assets.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const BG = '#FBFCFE';
const bg = { r: 251, g: 252, b: 254, alpha: 1 };

// ---------- Imagen Open Graph 1200x630 ----------
const W = 1200;
const H = 630;
const photoW = 400;
const photoH = 540;
const photoX = W - photoW - 80;
const photoY = (H - photoH) / 2;

// Retrato recortado como el arco del hero (parte superior redondeada).
const r = photoW / 2;
const archMask = Buffer.from(
  `<svg width="${photoW}" height="${photoH}"><path d="M0 ${r} A${r} ${r} 0 0 1 ${photoW} ${r} V${photoH} H0 Z" fill="#fff"/></svg>`
);
const photo = await sharp('src/assets/img/hero.jpg')
  .resize(photoW, photoH, { fit: 'cover', position: 'north' })
  .composite([{ input: archMask, blend: 'dest-in' }])
  .png()
  .toBuffer();

const logoH = 470;
const logo = await sharp('public/brand/logo-transparente-2000.png').resize({ height: logoH }).toBuffer();
const logoMeta = await sharp(logo).metadata();
const leftArea = photoX;
const logoX = Math.round((leftArea - logoMeta.width) / 2);
const logoY = Math.round((H - logoH) / 2);

await mkdir('public/og', { recursive: true });
await sharp({ create: { width: W, height: H, channels: 4, background: bg } })
  .composite([
    { input: logo, left: logoX, top: logoY },
    { input: photo, left: photoX, top: photoY },
  ])
  .flatten({ background: BG })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og/og-dra-valentina-salas.jpg');

// ---------- Iconos ----------
// Recorte cuadrado del emblema (círculo con glándulas) del logo de Instagram.
const emblem = () => sharp('public/brand/logo-instagram-1080.png').extract({ left: 270, top: 180, width: 540, height: 540 });

for (const size of [192, 512]) {
  await emblem().resize(size, size).flatten({ background: BG }).png().toFile(`public/icon-${size}.png`);
}

// favicon.ico con PNG embebidos (16, 32, 48).
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => emblem().resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return e;
});
await writeFile('public/favicon.ico', Buffer.concat([header, ...entries, ...pngs]));

console.log('OK: public/og/og-dra-valentina-salas.jpg, public/icon-192.png, public/icon-512.png, public/favicon.ico');
