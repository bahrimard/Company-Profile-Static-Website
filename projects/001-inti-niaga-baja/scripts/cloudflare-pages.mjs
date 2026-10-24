// Ubah hasil build (untuk Apache) menjadi folder siap Cloudflare Pages:
// - header keamanan diambil dari .htaccess hasil build (satu sumber: src/htaccess.njk) -> _headers
// - redirect URL lama dari src/_data/redirects.json -> _redirects (aturan berbasis query string dilewati: tidak didukung Pages)
// - .htaccess dan _deploy/ dibuang (tidak berlaku / tidak boleh terlayani)
// Pakai: node scripts/cloudflare-pages.mjs <folder-build>
import { readFileSync, writeFileSync, rmSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir || !existsSync(join(dir, "index.html"))) {
  console.error("Folder build tidak valid:", dir);
  process.exit(1);
}

// --- _headers ---
const ht = readFileSync(join(dir, ".htaccess"), "utf8");
const security = [...ht.matchAll(/^\s*Header always set ([\w-]+) "([^"]*)"/gm)].map(([, k, v]) => `  ${k}: ${v}`);
if (!security.some((l) => l.includes("Content-Security-Policy"))) throw new Error("CSP tidak ditemukan di .htaccess");

// Cache setahun hanya untuk folder yang isinya ber-hash atau berkas tak berubah (font, sprite ikon).
const immutable = /([.-][0-9A-Za-z]{8,10}\.(css|js|webp|jpg)|\.woff2|\.svg)$/;
const cacheRules = [];
for (const sub of ["css", "js", "fonts"]) {
  const files = readdirSync(join(dir, "assets", sub));
  const bad = files.filter((f) => !immutable.test(f));
  if (bad.length) console.warn(`Lewati cache immutable /assets/${sub}/ (berkas tanpa hash: ${bad.join(", ")})`);
  else cacheRules.push(`/assets/${sub}/*`);
}
if (existsSync(join(dir, "assets", "icons.svg"))) cacheRules.push("/assets/icons.svg");

const headers = [
  "# Dibuat otomatis oleh scripts/cloudflare-pages.mjs dari .htaccess hasil build. Jangan diedit manual.",
  "/*",
  ...security,
  "",
  ...cacheRules.flatMap((p) => [p, "  Cache-Control: public, max-age=31536000, immutable", ""]),
].join("\n");
writeFileSync(join(dir, "_headers"), headers);

// --- _redirects ---
const { rules } = JSON.parse(readFileSync(new URL("../src/_data/redirects.json", import.meta.url), "utf8"));
const plain = rules.filter((r) => !r.query && r.from !== "/" && r.to.startsWith("/"));
const skipped = rules.length - plain.length;
writeFileSync(join(dir, "_redirects"), [
  "# Dibuat otomatis dari src/_data/redirects.json. Redirect berbasis query string tidak didukung Cloudflare Pages.",
  ...plain.map((r) => `${r.from} ${r.to} 301`),
  "",
].join("\n"));

// --- robots.txt: demo harus TIDAK terindeks ---
// Google hanya membaca noindex (meta + X-Robots-Tag) bila halaman boleh di-crawl; "Disallow: /" justru bisa membuat
// URL terindeks tanpa isi bila ditautkan dari luar. Maka di demo: izinkan crawl, andalkan noindex di setiap respons.
const robots = readFileSync(join(dir, "robots.txt"), "utf8");
if (/Disallow: \/\s*$/m.test(robots)) {
  if (!headers.includes("X-Robots-Tag: noindex")) throw new Error("Demo tanpa X-Robots-Tag noindex — batal");
  writeFileSync(join(dir, "robots.txt"), [
    "# Demo (pra-rilis): crawl diizinkan agar mesin pencari MEMBACA noindex di setiap halaman",
    "# (meta robots + header X-Robots-Tag). Situs ini tidak boleh diindeks.",
    "User-agent: *",
    "Allow: /",
    "",
  ].join("\n"));
}

// --- buang yang khusus Apache / tidak boleh terlayani ---
rmSync(join(dir, ".htaccess"), { force: true });
rmSync(join(dir, "_deploy"), { recursive: true, force: true });

console.log(`_headers: ${security.length} header keamanan, ${cacheRules.length} aturan cache`);
console.log(`_redirects: ${plain.length} redirect (${skipped} dilewati: berbasis query string)`);
