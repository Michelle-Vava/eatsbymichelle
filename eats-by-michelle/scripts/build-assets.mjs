// Generates web-sized photos, icons and the social preview image.
// Run with: npm run assets   (outputs are committed; re-run only when photos or the logo change)
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src/assets/optimized');
const webDir = path.join(root, 'src/assets/web');
const pub = path.join(root, 'public');
const logo = path.join(root, 'src/assets/Logo élégant de Eats by Michelle.png');
const BLACK = { r: 11, g: 11, b: 11, alpha: 1 }; // site background (#0b0b0b)

fs.mkdirSync(webDir, { recursive: true });

// 1. Photos: 800px wide for the grid, 1200px for the hero image.
for (const file of fs.readdirSync(src).filter((f) => f.startsWith('IMG_') || /^[0-9a-f]{8}-/.test(f))) {
  const base = file.replace(/\.webp$/, '');
  await sharp(path.join(src, file)).rotate().resize({ width: 800 }).webp({ quality: 72 }).toFile(path.join(webDir, `${base}-800.webp`));
}
await sharp(path.join(src, 'IMG_0840.webp')).rotate().resize({ width: 1200 }).webp({ quality: 68 }).toFile(path.join(webDir, 'IMG_0840-1200.webp'));
await sharp(path.join(src, 'IMG_1591.webp')).rotate().resize({ width: 1200 }).webp({ quality: 74 }).toFile(path.join(webDir, 'IMG_1591-1200.webp'));

// 2. Round logo, used in the header.
const circle = (size) => Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`);
const roundLogo = async (size) =>
  sharp(logo).resize(size, size).composite([{ input: circle(size), blend: 'dest-in' }]).png();

await (await roundLogo(160)).webp({ quality: 90 }).toFile(path.join(webDir, 'logo-round-160.webp'));

// 3. Icons: round favicon, square (OS-masked) touch and PWA icons.
await (await roundLogo(64)).toFile(path.join(pub, 'favicon.png'));
await sharp(logo).resize(180, 180).png().toFile(path.join(pub, 'apple-touch-icon.png'));
await sharp(logo).resize(192, 192).png().toFile(path.join(pub, 'icon-192.png'));
await sharp(logo).resize(512, 512).png().toFile(path.join(pub, 'icon-512.png'));

// 4. Social preview (1200x630): logo on black with gold type.
const logoBuf = await (await roundLogo(540)).toBuffer();
const text = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <text x="640" y="270" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="#d8b866">Comfort food,</text>
  <text x="640" y="340" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="#d8b866" font-style="italic">elevated.</text>
  <rect x="642" y="378" width="80" height="2" fill="#c9a44c"/>
  <text x="640" y="430" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#e8e2d6" letter-spacing="2">HALIFAX HOME COOKING</text>
</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 4, background: BLACK } })
  .composite([{ input: logoBuf, left: 60, top: 45 }, { input: text, left: 0, top: 0 }])
  .flatten({ background: BLACK })
  .jpeg({ quality: 86 })
  .toFile(path.join(pub, 'social-preview.jpg'));

console.log('Assets built.');
