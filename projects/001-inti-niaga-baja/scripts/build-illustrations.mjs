// Ilustrasi produk (placeholder sampai foto asli ada): sprite mockups/shared/ill.svg -> WebP ber-hash di src/assets/ill/
// + src/_data/illustrations.json (id -> hash & lebar). Dirender ke gambar statis agar halaman katalog (28 kartu)
// tidak membebani render SVG di browser (Lighthouse TBT).
// Sprite dibangkitkan oleh mockups/build-ill.mjs (sumber gambar); skrip ini hanya merasterisasi.
// Pakai: docker compose run --rm app npm run illustrations
import sharp from "sharp";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { sha } from "./assets.mjs";

const OUT = "src/assets/ill";
const WIDTHS = [400, 800];
const QUALITY = 86;

const sprite = readFileSync("mockups/shared/ill.svg", "utf8");
const defs = /<defs>([\s\S]*?)<\/defs>/.exec(sprite)?.[1];
if (!defs) throw new Error("Sprite ill.svg tidak memuat <defs>");
const symbols = [...sprite.matchAll(/<symbol id="([a-z]+)" viewBox="0 0 400 300">([\s\S]*?)<\/symbol>/g)];
if (!symbols.length) throw new Error("Sprite ill.svg tidak memuat <symbol>");

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const meta = {};
let bytes = 0;
for (const [, id, body] of symbols) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><defs>${defs}</defs>${body}</svg>`;
  const buffers = {};
  for (const w of WIDTHS) {
    buffers[w] = await sharp(Buffer.from(svg), { density: 72 * (w / 400) })
      .resize({ width: w })
      .webp({ quality: QUALITY, alphaQuality: 90, effort: 5 })
      .toBuffer();
  }
  const hash = sha(Buffer.concat(WIDTHS.map((w) => buffers[w])));
  for (const w of WIDTHS) { writeFileSync(join(OUT, `ill-${id}-${w}.${hash}.webp`), buffers[w]); bytes += buffers[w].length; }
  meta[id] = { hash, widths: WIDTHS, width: 400, height: 300 };
}
writeFileSync("src/_data/illustrations.json", JSON.stringify(meta, null, 2) + "\n");
console.log(`${symbols.length} ilustrasi -> ${OUT}/ (${(bytes / 1024).toFixed(0)} KB total, ${WIDTHS.join("/")} px)`);
