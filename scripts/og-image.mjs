// Membuat gambar pratinjau tautan (Open Graph) 1200x630: public/og-image.jpg
// Jalankan: node scripts/og-image.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const W = 1200;
const H = 630;

// Latar: foto tribun stadion, digelapkan dengan gradien merah-hitam.
const bg = await sharp(`${root}public/images/tribun-persibat.jpg`)
  .resize(W, H, { fit: 'cover', position: 'centre' })
  .toBuffer();

const overlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0d0d0f" stop-opacity="0.96"/>
      <stop offset="0.55" stop-color="#0d0d0f" stop-opacity="0.82"/>
      <stop offset="1" stop-color="#4a070a" stop-opacity="0.45"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="0" y="${H - 14}" width="${W}" height="14" fill="#d7141a"/>

  <!-- garis lapangan: lingkaran tengah di kanan -->
  <circle cx="1010" cy="315" r="230" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3"/>
  <line x1="1010" y1="0" x2="1010" y2="${H}" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3"/>

  <text x="80" y="150" font-family="Impact, 'Arial Black', sans-serif" font-size="30" letter-spacing="6" fill="#ff8a8e">SEJAK 5 SEPTEMBER 1974</text>
  <text x="74" y="290" font-family="Impact, 'Arial Black', sans-serif" font-size="150" fill="#f4f1ec">PERSIBAT</text>
  <text x="74" y="420" font-family="Impact, 'Arial Black', sans-serif" font-size="128" fill="#e8202a">BATANG</text>
  <text x="80" y="500" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#f4f1ec" fill-opacity="0.85">Laskar Banteng Alas Roban · Kabupaten Batang, Jawa Tengah</text>
</svg>`);

// Lambang dalam lingkaran putih.
const D = 250;
const ring = Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${D / 2}" cy="${D / 2}" r="${D / 2}" fill="#fff"/></svg>`);
const logo = await sharp(`${root}public/images/logo.jpg`).resize(Math.round(D * 0.72), Math.round(D * 0.72), { fit: 'contain', background: '#ffffff' }).toBuffer();
const badge = await sharp(ring)
  .composite([{ input: logo, gravity: 'centre' }, { input: Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${D / 2}" cy="${D / 2}" r="${D / 2}" fill="#fff"/></svg>`), blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(bg)
  .composite([
    { input: overlay, top: 0, left: 0 },
    { input: badge, top: Math.round(315 - D / 2), left: Math.round(1010 - D / 2) },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(`${root}public/og-image.jpg`);

console.log('public/og-image.jpg dibuat');
