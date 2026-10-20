// Olah gambar sumber -> WebP responsif ber-hash + ikon + gambar Open Graph (JPEG, tanpa teks).
// Membuang EXIF/metadata (termasuk GPS) dan menghormati orientasi.
// Pakai: docker compose run --rm app npm run images
import sharp from "sharp";
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";
import { sha } from "./assets.mjs";

const SRC = "img-source";
const OUT = "src/assets/img";
const WIDTHS = [320, 640, 960, 1280];
const QUALITY = 76;
const NAVY = "#071a3a";
const ORANGE = "#f26906";

if (!existsSync(SRC)) {
  console.error(`Folder ${SRC}/ tidak ditemukan (tidak ikut image Docker). Jalankan via compose: docker compose run --rm app npm run images`);
  process.exit(1);
}

const catalog = JSON.parse(readFileSync("src/_data/images.json", "utf8")).items;
const byId = new Map(catalog.map((i) => [i.id, i]));
const products = JSON.parse(readFileSync("src/_data/products.json", "utf8"));
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, "og"), { recursive: true });

const sizes = {};
let bytesIn = 0;
let bytesOut = 0;
let skipped = 0;

for (const im of catalog) {
  if (im.use === "no") { skipped++; continue; }
  const input = join(SRC, im.file);
  let pipeline = sharp(input, { failOn: "error" }).rotate(); // auto-orient lalu hapus tag orientasi
  if (im.kind === "logo") pipeline = pipeline.trim({ threshold: 12 }); // buang bingkai putih berlebih
  const base = await pipeline.toBuffer();
  const { width, height } = await sharp(base).metadata();
  let widths = WIDTHS.filter((w) => w <= width);
  if (!widths.length) widths = [width]; // sumber lebih kecil dari 320px: pakai ukuran aslinya
  else if (width <= WIDTHS.at(-1) && width - widths.at(-1) > 80) widths.push(width); // tambah ukuran asli bila cukup berbeda
  widths = [...new Set(widths)].sort((a, b) => a - b);

  const variants = [];
  for (const w of widths) variants.push({ w, buf: await sharp(base).resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 5 }).toBuffer() });
  const hash = sha(Buffer.concat(variants.map((v) => v.buf)));
  for (const v of variants) { writeFileSync(join(OUT, `${im.id}-${v.w}.${hash}.webp`), v.buf); bytesOut += v.buf.length; }
  bytesIn += readFileSync(input).length;
  sizes[im.id] = { width, height, widths, hash };
}

// ── Ikon situs dari lambang "NB" pada logo ───────────────────────────────────
const logo = byId.get("logo-full");
const lm = await sharp(join(SRC, logo.file)).metadata();
const crop = { left: Math.round(lm.width * 0.27), top: Math.round(lm.height * 0.215), width: Math.round(lm.width * 0.455), height: Math.round(lm.height * 0.4) };
const side = Math.max(crop.width, crop.height);
const mark = await sharp(join(SRC, logo.file)).extract(crop).extend({
  top: Math.floor((side - crop.height) / 2), bottom: Math.ceil((side - crop.height) / 2),
  left: Math.floor((side - crop.width) / 2), right: Math.ceil((side - crop.width) / 2),
  background: "#ffffff",
}).toBuffer();
for (const [name, px] of [["favicon-32.png", 32], ["favicon-192.png", 192], ["apple-touch-icon.png", 180], ["favicon-512.png", 512]]) {
  await sharp(mark).resize(px, px).png({ compressionLevel: 9 }).toFile(join(OUT, name));
}

// ── Gambar Open Graph 1200x630 (JPEG; WhatsApp/Facebook belum andal membaca WebP). Tanpa teks: tak butuh font sistem ──
const jpeg = (img) => img.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
const og = { default: null, products: {} };

async function writeOg(name, buf) {
  const hash = sha(buf);
  const file = `${name}.${hash}.jpg`;
  writeFileSync(join(OUT, "og", file), buf);
  return `/assets/img/og/${file}`;
}

{
  const trimmed = await sharp(join(SRC, logo.file)).trim({ threshold: 12 }).toBuffer();
  const logoImg = await sharp(trimmed).resize({ width: 1000, height: 500, fit: "inside" }).toBuffer();
  const m = await sharp(logoImg).metadata();
  const card = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="560"><rect width="1100" height="560" rx="24" fill="#ffffff"/></svg>');
  og.default = await writeOg("default", await jpeg(sharp({ create: { width: 1200, height: 630, channels: 3, background: NAVY } }).composite([
    { input: card, left: 50, top: 35 },
    { input: logoImg, left: Math.round((1200 - m.width) / 2), top: Math.round((630 - m.height) / 2) },
  ])));
}

const band = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="70"><rect width="1200" height="70" fill="${NAVY}"/><rect width="1200" height="8" fill="${ORANGE}"/></svg>`);
for (const p of products) {
  const imId = (p.images ?? []).find((id) => byId.get(id)?.use !== "no");
  if (!imId) continue;
  const photo = await sharp(join(SRC, byId.get(imId).file)).rotate().resize({ width: 1000, height: 490, fit: "inside" }).toBuffer();
  const m = await sharp(photo).metadata();
  og.products[p.slug] = await writeOg(`produk-${p.slug}`, await jpeg(sharp({ create: { width: 1200, height: 630, channels: 3, background: "#ffffff" } }).composite([
    { input: photo, left: Math.round((1200 - m.width) / 2), top: Math.round(35 + (490 - m.height) / 2) },
    { input: band, left: 0, top: 560 },
  ])));
}

writeFileSync("src/_data/imageSizes.json", JSON.stringify(sizes, null, 2) + "\n");
writeFileSync("src/_data/ogImages.json", JSON.stringify(og, null, 2) + "\n");
const kb = (n) => Math.round(n / 1024);
console.log(`Gambar: ${Object.keys(sizes).length} diolah, ${skipped} dilewati (use=no). Sumber ${kb(bytesIn)} KB -> WebP ${kb(bytesOut)} KB (semua ukuran). OG: 1 default + ${Object.keys(og.products).length} produk.`);
