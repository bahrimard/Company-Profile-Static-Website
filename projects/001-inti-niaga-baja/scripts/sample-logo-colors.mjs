// Memverifikasi warna brand dari file logo asli (mengelompokkan piksel berwarna, mengabaikan putih/abu-abu).
// Pakai: docker compose run --rm app node scripts/sample-logo-colors.mjs [path-logo]
import sharp from "sharp";

const file = process.argv[2] ?? "img-source/original/logo/logo-niagabaja.jpeg";
const { data, info } = await sharp(file).resize(400, 400, { fit: "inside" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });

const buckets = new Map();
for (let i = 0; i < data.length; i += info.channels) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  if (sat < 0.35 || max < 40) continue; // lewati putih, abu-abu, hitam
  const key = `${r >> 4},${g >> 4},${b >> 4}`;
  const e = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
  e.n++; e.r += r; e.g += g; e.b += b;
  buckets.set(key, e);
}
const hex = (v) => Math.round(v).toString(16).padStart(2, "0").toUpperCase();
const top = [...buckets.values()].sort((a, b) => b.n - a.n).slice(0, 8);
console.log(`Logo: ${file} (${info.width}x${info.height})`);
for (const e of top) console.log(`#${hex(e.r / e.n)}${hex(e.g / e.n)}${hex(e.b / e.n)}  piksel=${e.n}`);
