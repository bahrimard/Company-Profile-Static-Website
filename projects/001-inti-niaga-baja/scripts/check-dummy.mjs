// Gate go-live: daftar semua data DUMMY. Dengan --launch, keluar dengan kode 1 selama masih ada DUMMY
// atau SITE_URL masih placeholder (.local/.test/localhost).
// Pakai: npm run check:dummy            -> ringkasan
//        npm run check:dummy -- --list  -> daftar lengkap (bahan checklist go-live)
//        npm run build:launch           -> memanggil dengan --launch
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DATA = "src/_data";
const args = process.argv.slice(2);
const launch = args.includes("--launch");
const list = args.includes("--list");

/** Telusuri objek; catat setiap objek yang memiliki dummy === true (anak-anaknya tidak dihitung lagi). */
function walk(node, path, out) {
  if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${path}[${i}]`, out));
  if (node && typeof node === "object") {
    if (node.dummy === true) {
      const label = node.name ?? node.title ?? node.slug ?? node.id ?? node.sku ?? node.value ?? node.url ?? "";
      out.push({ path, label: String(label).slice(0, 70) });
      return;
    }
    for (const [k, v] of Object.entries(node)) walk(v, path ? `${path}.${k}` : k, out);
  }
}

const found = [];
for (const f of readdirSync(DATA).filter((n) => n.endsWith(".json") && n !== "imageSizes.json")) {
  const out = [];
  walk(JSON.parse(readFileSync(join(DATA, f), "utf8")), "", out);
  for (const o of out) found.push({ file: f, ...o });
}
// Catatan "needsReview" pada artikel dan galeri juga wajib ditinjau sebelum go-live
const reviews = [];
for (const f of readdirSync("src/artikel/posts").filter((n) => n.endsWith(".md"))) {
  const src = readFileSync(join("src/artikel/posts", f), "utf8");
  if (/^needsReview:/m.test(src)) reviews.push(`artikel/${f}`);
}
const gallery = JSON.parse(readFileSync(join(DATA, "gallery.json"), "utf8"));
for (const g of gallery) if (g.needsReview?.length) reviews.push(`galeri ${g.id}: ${g.needsReview.join("; ")}`);
const images = JSON.parse(readFileSync(join(DATA, "images.json"), "utf8")).items.filter((i) => i.use === "review");

const byFile = {};
for (const f of found) (byFile[f.file] ??= []).push(f);

console.log("Data DUMMY yang WAJIB diganti/diverifikasi sebelum go-live:");
for (const [file, items] of Object.entries(byFile)) {
  console.log(`  ${file}: ${items.length} entri`);
  if (list) for (const it of items) console.log(`      - ${it.path}${it.label ? `  (${it.label})` : ""}`);
}
console.log(`  Gambar berstatus 'review' (perlu keputusan/verifikasi): ${images.length}`);
if (list) for (const i of images) console.log(`      - ${i.id}: ${i.note}`);
console.log(`  Catatan 'needsReview' (artikel/galeri): ${reviews.length}`);
if (list) for (const r of reviews) console.log(`      - ${r}`);

// ── Mode dokumen: tulis daftar DUMMY sebagai Markdown (bahan checklist go-live) ───────────────────────────────
if (args.includes("--md")) {
  const GUIDE = {
    "site.json": "Data usaha: alamat, koordinat, telepon, email, jam operasional, sosmed, URL peta, SEO default. Harus data asli dan **identik** dengan Google Business Profile (NAP). Nomor WhatsApp sudah ASLI dan tidak termasuk daftar ini.",
    "products.json": "Katalog: nama, ukuran, berat teoritis, harga, stok, tanggal pembaruan harga. Ganti dengan data asli; harga yang belum pasti = `null` (tampil \"Hubungi kami untuk harga terbaik\"). Isi `priceUpdatedAt` bila harga diisi.",
    "about.json": "Profil singkat, visi, dan misi (cerita asal nama dari situs lama sudah asli). Sesuaikan dengan fakta usaha.",
    "advantages.json": "Lima keunggulan di beranda. Hanya klaim yang benar-benar bisa dipenuhi (mis. \"Material ber-SNI\", \"Gratis ongkir\").",
    "testimonials.json": "**Nama fiktif.** Jangan dipublikasikan sebagai asli. Ganti dengan testimoni pelanggan nyata yang memberi izin, atau hapus bagian testimoni dari beranda.",
    "gallery.json": "Keterangan foto galeri (ditulis Claude). Periksa kesesuaian dengan foto dan lakukan crop/blur bila perlu.",
    "serviceAreas.json": "Daftar kecamatan layanan serta syarat pengiriman (radius gratis ongkir, minimal belanja, batas jam same-day).",
  };
  const esc = (s) => String(s).replace(/\|/g, "\\|");
  const today = new Date().toISOString().slice(0, 10);
  const L = [];
  L.push("# Daftar Data DUMMY — wajib diganti sebelum go-live", "");
  L.push(`> **Dibuat otomatis** oleh \`npm run check:dummy -- --md\` pada ${today}. Jangan diedit tangan: ganti datanya lalu jalankan ulang perintah itu (lihat bagian "Cara memperbarui").`, "");
  L.push(`**Ringkasan:** ${found.length} entri data DUMMY di ${Object.keys(byFile).length} berkas · ${images.length} gambar berstatus \`review\` · ${reviews.length} catatan \`needsReview\`.`, "");
  L.push("Selama angka-angka ini belum nol, `npm run build:launch` **menolak** membangun rilis produksi (gate go-live).", "");
  L.push("## Cara mengganti dan menandai selesai", "");
  L.push("1. Buka berkas data di `projects/001-inti-niaga-baja/src/_data/` (panduan: `CONTENT-GUIDE.md`).", "2. Ganti nilainya dengan data asli.", "3. Ubah penanda `\"dummy\": true` menjadi **`\"dummy\": false`** pada objek itu (pada produk: produk **dan** setiap variannya; set juga `needsVerification` ke `false`). Pada berkas selain `products.json`, `testimonials.json`, dan `advantages.json` baris `dummy` boleh dihapus.", "4. Jalankan `docker compose run --rm app npm run check:dummy` — angka harus turun.", "5. Ulangi sampai nol, lalu `npm run build:launch`.", "");
  L.push("## 1. Data pada berkas JSON", "");
  L.push("| Berkas | Entri | Apa yang harus dilakukan |", "|---|---:|---|");
  for (const [file, items] of Object.entries(byFile)) L.push(`| \`${file}\` | ${items.length} | ${esc(GUIDE[file] ?? "Ganti dengan data asli.")} |`);
  L.push("");
  for (const [file, items] of Object.entries(byFile)) {
    L.push(`### \`${file}\` — ${items.length} entri`, "");
    L.push("| Lokasi (path) | Isi/label saat ini |", "|---|---|");
    for (const it of items) L.push(`| \`${esc(it.path || "(seluruh berkas)")}\` | ${esc(it.label || "—")} |`);
    L.push("");
  }
  L.push("## 2. Gambar berstatus `review` (hak pakai/merek/kualitas belum jelas)", "");
  L.push("Ubah `use` menjadi `ok` di `src/_data/images.json` **hanya** setelah foto itu milik sendiri atau izin pakainya jelas, tanpa logo/merek pihak lain, dan data sensitif (nomor telepon lama, plat nomor, wajah) sudah di-crop/blur. Atau ganti dengan foto baru.", "");
  L.push("| ID | Catatan |", "|---|---|");
  for (const i of images) L.push(`| \`${i.id}\` | ${esc(i.note)} |`);
  L.push("");
  L.push("## 3. Catatan `needsReview` (artikel & galeri)", "");
  for (const r of reviews) L.push(`- ${r}`);
  L.push("");
  L.push("## 4. Tindakan manual di luar data JSON", "");
  L.push("- [ ] **Domain final** → `SITE_URL` pada `.env` (gate menolak `.local/.test/localhost`).");
  L.push("- [ ] **Logo asli** (vektor/PNG transparan) menggantikan JPEG lama; verifikasi warna navy `#0C2B5C` / oranye `#F26906`.");
  L.push("- [ ] **URL embed Google Maps** resmi pada `site.json → map.embedUrl` (hanya URL `https://www.google.com/maps/embed?pb=…`).");
  L.push("- [ ] **Foto produk milik sendiri** untuk hollow, baja profil, pipa, dan besi beton (belum ada foto sama sekali di situs lama).");
  L.push("- [ ] **Klaim \"SNI\"** (beranda, artikel, produk): pastikan setiap produk yang diklaim memang bersertifikat SNI.");
  L.push("- [ ] **Merek pada foto** (PROFIT, NIKKO STEEL): benar dijual toko dan boleh dipakai; bila tidak, ganti foto.");
  L.push("- [ ] **Kebijakan Privasi**: tinjau (draf umum) oleh pihak yang paham UU PDP; perbarui bila Fase 2 menyimpan data.");
  L.push("- [ ] **Artikel #10** semula memuat alamat/WA/tahun lama; kini memakai variabel dari `site.json` — baca ulang setelah data asli masuk.");
  L.push("- [ ] **Google Business Profile**: samakan nama, alamat, telepon, jam, dan situs dengan `site.json`.", "");
  L.push("## Cara memperbarui dokumen ini", "");
  L.push("```bash", "docker compose run --rm app node scripts/check-dummy.mjs --md --out=.tmp-dummy.md", "```", "", "Lalu salin `.tmp-dummy.md` ke `notes/2-organize/projects/001-inti-niaga-baja-daftar-data-dummy.md`.", "");
  const text = L.join("\n");
  const outArg = args.find((a) => a.startsWith("--out="));
  if (outArg) { writeFileSync(outArg.slice(6), text); console.log(`Ditulis: ${outArg.slice(6)} (${found.length} entri, ${images.length} gambar review, ${reviews.length} needsReview)`); }
  else process.stdout.write(text);
  process.exit(0);
}

const problems = [];
if (found.length) problems.push(`${found.length} entri data masih DUMMY`);
if (images.length) problems.push(`${images.length} gambar masih berstatus 'review'`);
if (reviews.length) problems.push(`${reviews.length} catatan needsReview belum selesai`);
const host = new URL(process.env.SITE_URL ?? "https://niagabajacisoka.local").hostname;
if (/(^localhost$|\.local$|\.test$|\.localhost$|^127\.|^\[?::1)/.test(host)) problems.push(`SITE_URL masih placeholder (${host})`);

if (launch && problems.length) {
  console.error(`\nBUILD LAUNCH DITOLAK:\n  - ${problems.join("\n  - ")}\nGanti data DUMMY, set SITE_URL domain final, lalu ulangi.`);
  process.exit(1);
}
console.log(launch ? "\nGate go-live: LOLOS" : `\n(mode pra-rilis) ${problems.length ? `Catatan: ${problems.join("; ")}` : "Tidak ada masalah"}`);
