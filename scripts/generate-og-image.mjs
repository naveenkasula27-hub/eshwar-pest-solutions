import sharp from "sharp";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const bgPath = resolve(root, "src/assets/photos/technician-hero.webp");
const logoPath = resolve(root, "src/assets/brand-mark.png");
const outPath = resolve(root, "public/og-image.jpg");

const W = 1200;
const H = 630;

const bg = await sharp(bgPath).resize(W, H, { fit: "cover", position: "attention" }).toBuffer();

const logo = await sharp(logoPath).resize(90, 90).toBuffer();
const logoBase64 = logo.toString("base64");

const overlaySvg = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#112d4e" stop-opacity="0.15"/>
      <stop offset="55%" stop-color="#112d4e" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#112d4e" stop-opacity="0.92"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <image x="60" y="60" width="90" height="90" href="data:image/png;base64,${logoBase64}"/>
  <text x="170" y="118" font-family="Arial, sans-serif" font-weight="800" font-size="46" fill="#F9F7F7" letter-spacing="1">PESTICORE</text>
  <text x="60" y="480" font-family="Arial, sans-serif" font-weight="800" font-size="56" fill="#F9F7F7">Pest-Free Homes &amp; Businesses,</text>
  <text x="60" y="545" font-family="Arial, sans-serif" font-weight="800" font-size="56" fill="#F9F7F7">Guaranteed.</text>
  <text x="60" y="595" font-family="Arial, sans-serif" font-weight="500" font-size="28" fill="#DCE6F2">Termite · Cockroach · Rodent · Deep Cleaning — Hyderabad &amp; Telangana</text>
</svg>
`);

await sharp(bg)
  .composite([{ input: overlaySvg, top: 0, left: 0 }])
  .jpeg({ quality: 82 })
  .toFile(outPath);

console.log("OG image written to", outPath);
