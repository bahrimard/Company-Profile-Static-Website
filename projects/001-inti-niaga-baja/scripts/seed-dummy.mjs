// Seeder data contoh (DUMMY) untuk katalog produk. Menghasilkan src/_data/products.json.
// SEMUA nilai (produk, ukuran, berat teoritis, harga, stok) adalah DATA CONTOH, bukan data asli.
// Pakai: docker compose run --rm app npm run seed   (menolak menimpa file yang sudah ada tanpa --force)
import { existsSync, writeFileSync } from "node:fs";

const OUT = "src/_data/products.json";
if (existsSync(OUT) && !process.argv.includes("--force")) {
  console.error(`${OUT} sudah ada. Pakai --force untuk menimpa (edit manual akan hilang).`);
  process.exit(1);
}

const TODAY = "2026-10-19";
const round = (n, step = 500) => Math.round(n / step) * step;
const r1 = (n) => Math.round(n * 10) / 10;

// Berat teoritis (kg per meter). Hanya perkiraan untuk data contoh.
const SHS = (a, b, t) => ((2 * (a + b) - 4 * t) * t * 7.85) / 1000;
const PIPE = (od, t) => (Math.PI * (od - t) * t * 7.85) / 1000;
const BAR = (d) => 0.00617 * d * d;
const LIPC = (web, flange, lip, t) => ((web + 2 * flange + 2 * lip - 6 * t) * t * 7.85) / 1000;

let idx = 0; // penghitung varian global (untuk pola stok & harga kosong yang deterministik)
const seenSku = new Set();

function variant(prefix, spec) {
  idx++;
  const { size, thickness = null, length = null, weight = null, unit, price, pricePerKg, stockOverride } = spec;
  const dims = (size.match(/\d+(?:[.,]\d+)?/g) ?? [size.replace(/\W+/g, "")]).map((d) => d.replace(",", ".")).join("x");
  let sku = `${prefix}-${dims}${thickness !== null ? `-${thickness}` : ""}`;
  while (seenSku.has(sku)) sku += "b";
  seenSku.add(sku);

  let finalPrice = price !== undefined ? price : pricePerKg && weight ? round(weight * pricePerKg) : null;
  if (price === undefined && finalPrice !== null && idx % 6 === 5) finalPrice = null; // sebagian sengaja kosong (uji tampilan "Hubungi kami")

  const stock = stockOverride ?? (idx % 17 === 0 ? "habis" : idx % 11 === 0 ? "inden" : "tersedia");
  return {
    sku,
    size,
    thickness,
    length,
    weight,
    weightNote: weight !== null ? "teoritis" : null,
    unit,
    price: finalPrice,
    stock,
    priceUpdatedAt: finalPrice !== null ? TODAY : null,
    dummy: true,
  };
}

function product(def) {
  const { prefix, variants, ...rest } = def;
  return {
    brand: null,
    standard: null,
    images: [],
    placeholder: def.category,
    featured: false,
    active: true,
    extraSpecs: [],
    needsVerification: true,
    ...rest,
    variants: variants.map((v) => variant(prefix, v)),
    dummy: true,
  };
}

const P = [];

// ── 1. Baja Profil & Konstruksi ───────────────────────────────────────────────
const KG_PROFIL = 15800;
P.push(product({
  slug: "besi-wf-wide-flange", name: "Besi WF (Wide Flange)", category: "baja-profil-konstruksi", prefix: "WF", featured: true,
  description: "Baja profil WF untuk kolom dan balok struktur bangunan, gudang, dan pabrik. Panjang standar 12 m.",
  variants: [
    { size: "150 × 75 × 5 × 7 mm", length: 12, weight: r1(14.0 * 12), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "200 × 100 × 5,5 × 8 mm", length: 12, weight: r1(21.3 * 12), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "250 × 125 × 6 × 9 mm", length: 12, weight: r1(29.6 * 12), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "300 × 150 × 6,5 × 9 mm", length: 12, weight: r1(36.7 * 12), unit: "batang", pricePerKg: KG_PROFIL },
  ],
}));
P.push(product({
  slug: "besi-h-beam", name: "Besi H-Beam", category: "baja-profil-konstruksi", prefix: "HB",
  description: "Baja profil H-Beam dengan sayap lebar untuk kolom dan struktur beban berat. Panjang standar 12 m.",
  variants: [
    { size: "150 × 150 × 7 × 10 mm", length: 12, weight: r1(31.5 * 12), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "200 × 200 × 8 × 12 mm", length: 12, weight: r1(49.9 * 12), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "250 × 250 × 9 × 14 mm", length: 12, weight: r1(72.4 * 12), unit: "batang", price: null },
  ],
}));
P.push(product({
  slug: "besi-i-beam", name: "Besi I-Beam", category: "baja-profil-konstruksi", prefix: "IB",
  description: "Baja profil I-Beam untuk balok dan rangka struktur. Harga dikonfirmasi per proyek.",
  variants: [
    { size: "100 × 55 × 4,1 × 5,7 mm", length: 12, weight: r1(8.1 * 12), unit: "batang", price: null },
    { size: "140 × 73 × 4,7 × 6,9 mm", length: 12, weight: r1(12.9 * 12), unit: "batang", price: null },
  ],
}));
P.push(product({
  slug: "besi-kanal-unp", name: "Besi Kanal UNP", category: "baja-profil-konstruksi", prefix: "UNP",
  description: "Baja kanal bentuk U untuk rangka, tangga, dan struktur penopang. Panjang standar 6 m.",
  variants: [
    { size: "100 × 50 × 5 × 7,5 mm", length: 6, weight: r1(9.36 * 6), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "125 × 65 × 6 × 8 mm", length: 6, weight: r1(13.4 * 6), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "150 × 75 × 6,5 × 10 mm", length: 6, weight: r1(18.6 * 6), unit: "batang", pricePerKg: KG_PROFIL },
  ],
}));
P.push(product({
  slug: "besi-kanal-cnp", name: "Besi Kanal CNP (C Lip)", category: "baja-profil-konstruksi", prefix: "CNP",
  description: "Baja kanal C berlip untuk gording, rangka atap, dan struktur ringan-menengah. Panjang standar 6 m.",
  variants: [
    { size: "100 × 50 × 20 mm", thickness: 2.3, length: 6, weight: r1(LIPC(100, 50, 20, 2.3) * 6), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "100 × 50 × 20 mm", thickness: 3.2, length: 6, weight: r1(LIPC(100, 50, 20, 3.2) * 6), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "125 × 50 × 20 mm", thickness: 3.2, length: 6, weight: r1(LIPC(125, 50, 20, 3.2) * 6), unit: "batang", pricePerKg: KG_PROFIL },
    { size: "150 × 65 × 20 mm", thickness: 3.2, length: 6, weight: r1(LIPC(150, 65, 20, 3.2) * 6), unit: "batang", pricePerKg: KG_PROFIL },
  ],
}));

// ── 2. Besi Beton & Wiremesh ──────────────────────────────────────────────────
P.push(product({
  slug: "besi-beton-ulir-sni", name: "Besi Beton Ulir SNI", category: "besi-beton-wiremesh", prefix: "BU", featured: true, standard: "SNI 2052",
  description: "Besi beton ulir untuk tulangan struktur beton: pondasi, kolom, balok, dan pelat. Panjang 12 m.",
  extraSpecs: [{ label: "Jenis", value: "Ulir (deformed)" }],
  variants: [10, 13, 16, 19].map((d) => ({ size: `D${d} mm`, length: 12, weight: r1(BAR(d) * 12), unit: "batang", pricePerKg: 14200 })),
}));
P.push(product({
  slug: "besi-beton-polos-sni", name: "Besi Beton Polos SNI", category: "besi-beton-wiremesh", prefix: "BP", standard: "SNI 2052",
  description: "Besi beton polos untuk sengkang dan tulangan ringan. Panjang 12 m.",
  extraSpecs: [{ label: "Jenis", value: "Polos (plain)" }],
  variants: [8, 10, 12].map((d) => ({ size: `Ø${d} mm`, length: 12, weight: r1(BAR(d) * 12), unit: "batang", pricePerKg: 13800 })),
}));
P.push(product({
  slug: "wiremesh", name: "Wiremesh", category: "besi-beton-wiremesh", prefix: "WM",
  description: "Anyaman besi las untuk pelat lantai, jalan beton, dan pengecoran luas. Ukuran lembar 2,1 × 5,4 m.",
  extraSpecs: [{ label: "Ukuran lembar", value: "2,1 × 5,4 m" }, { label: "Jarak antar kawat", value: "15 × 15 cm" }],
  images: ["p-wiremesh"],
  variants: [
    { size: "M6 (Ø6 mm)", unit: "lembar", price: 385000 },
    { size: "M8 (Ø8 mm)", unit: "lembar", price: 640000 },
    { size: "M10 (Ø10 mm)", unit: "lembar", price: null },
  ],
}));
P.push(product({
  slug: "kawat-bendrat", name: "Kawat Bendrat", category: "besi-beton-wiremesh", prefix: "KB",
  description: "Kawat pengikat tulangan besi beton. Tersedia eceran per kilogram dan gulungan.",
  images: ["p-kawat-bendrat"],
  variants: [
    { size: "Eceran", unit: "kg", price: 21500 },
    { size: "Gulungan 25 kg", weight: 25, unit: "roll", price: 520000 },
  ],
}));

// ── 3. Pipa & Besi Hollow ─────────────────────────────────────────────────────
const SIZES_KOTAK = [[20, 20, 0.8], [30, 30, 1.0], [40, 40, 1.2], [40, 40, 1.6], [50, 50, 1.6], [50, 50, 2.0], [60, 60, 2.0]];
P.push(product({
  slug: "besi-hollow-kotak", name: "Besi Hollow Kotak (Persegi)", category: "pipa-besi-hollow", prefix: "HK", featured: true,
  description: "Besi hollow kotak untuk rangka kanopi, pagar, kusen, dan fabrikasi. Panjang 6 m.",
  variants: SIZES_KOTAK.map(([a, b, t]) => ({ size: `${a} × ${b} mm`, thickness: t, length: 6, weight: r1(SHS(a, b, t) * 6), unit: "batang", pricePerKg: 16500 })),
}));
P.push(product({
  slug: "besi-hollow-persegi-panjang", name: "Besi Hollow Persegi Panjang", category: "pipa-besi-hollow", prefix: "HP",
  description: "Besi hollow persegi panjang untuk rangka pintu, pagar, dan konstruksi ringan. Panjang 6 m.",
  variants: [[20, 40, 1.2], [40, 60, 1.6], [40, 60, 2.0], [50, 100, 2.0]].map(([a, b, t]) => ({ size: `${a} × ${b} mm`, thickness: t, length: 6, weight: r1(SHS(a, b, t) * 6), unit: "batang", pricePerKg: 16500 })),
}));
P.push(product({
  slug: "besi-hollow-galvanis", name: "Besi Hollow Galvanis", category: "pipa-besi-hollow", prefix: "HG",
  description: "Besi hollow berlapis galvanis, lebih tahan karat untuk area terbuka. Panjang 6 m.",
  variants: [[40, 40, 1.2], [40, 40, 1.6], [50, 50, 1.6]].map(([a, b, t]) => ({ size: `${a} × ${b} mm`, thickness: t, length: 6, weight: r1(SHS(a, b, t) * 6), unit: "batang", pricePerKg: 19500 })),
}));
const PIPES = [['1/2"', 21.3, 2.0], ['3/4"', 26.7, 2.3], ['1"', 33.4, 2.6], ['2"', 60.3, 2.9]];
P.push(product({
  slug: "pipa-besi-hitam", name: "Pipa Besi Hitam", category: "pipa-besi-hollow", prefix: "PH",
  description: "Pipa besi hitam untuk instalasi air, gas, dan rangka. Panjang 6 m.",
  variants: PIPES.map(([n, od, t]) => ({ size: `${n} (Ø luar ${String(od).replace(".", ",")} mm)`, thickness: t, length: 6, weight: r1(PIPE(od, t) * 6), unit: "batang", pricePerKg: 17500 })),
}));
P.push(product({
  slug: "pipa-besi-galvanis", name: "Pipa Besi Galvanis", category: "pipa-besi-hollow", prefix: "PG", featured: true,
  description: "Pipa besi berlapis galvanis, tahan karat untuk instalasi air dan struktur luar ruangan. Panjang 6 m.",
  variants: PIPES.map(([n, od, t]) => ({ size: `${n} (Ø luar ${String(od).replace(".", ",")} mm)`, thickness: t, length: 6, weight: r1(PIPE(od, t) * 6), unit: "batang", pricePerKg: 20500 })),
}));
P.push(product({
  slug: "pipa-seamless", name: "Pipa Seamless (Hitam)", category: "pipa-besi-hollow", prefix: "PS",
  description: "Pipa seamless tanpa sambungan las untuk tekanan tinggi dan industri. Harga dikonfirmasi per ukuran.",
  variants: [
    { size: '2" Sch 40 (Ø luar 60,3 mm)', thickness: 3.9, length: 6, weight: r1(PIPE(60.3, 3.9) * 6), unit: "batang", price: null },
    { size: '3" Sch 40 (Ø luar 88,9 mm)', thickness: 5.5, length: 6, weight: r1(PIPE(88.9, 5.5) * 6), unit: "batang", price: null },
  ],
}));

// ── 4. Baja Ringan ────────────────────────────────────────────────────────────
P.push(product({
  slug: "kanal-c-baja-ringan", name: "Kanal C Baja Ringan (Truss)", category: "baja-ringan", prefix: "KC", featured: true,
  description: "Kanal C baja ringan untuk rangka atap (kuda-kuda). Berlapis anti karat, ringan, dan cepat dipasang. Panjang 6 m.",
  images: ["p-kanal-c"],
  extraSpecs: [{ label: "Lapisan", value: "Galvalum" }],
  variants: [
    { size: "C75 × 35 × 10 mm", thickness: 0.65, length: 6, weight: r1(LIPC(75, 35, 10, 0.65) * 6), unit: "batang", price: 74000 },
    { size: "C75 × 35 × 10 mm", thickness: 0.75, length: 6, weight: r1(LIPC(75, 35, 10, 0.75) * 6), unit: "batang", price: 92000 },
    { size: "C75 × 35 × 10 mm", thickness: 1.0, length: 6, weight: r1(LIPC(75, 35, 10, 1.0) * 6), unit: "batang", price: null },
  ],
}));
P.push(product({
  slug: "reng-baja-ringan", name: "Reng Baja Ringan", category: "baja-ringan", prefix: "RB",
  description: "Reng baja ringan sebagai dudukan penutup atap. Panjang 6 m.",
  extraSpecs: [{ label: "Lapisan", value: "Galvalum" }],
  variants: [
    { size: "R30 (lebar 30 mm)", thickness: 0.45, length: 6, unit: "batang", price: 38500 },
    { size: "R30 (lebar 30 mm)", thickness: 0.55, length: 6, unit: "batang", price: null },
  ],
}));

// ── 5. Atap & Penutup Atap ────────────────────────────────────────────────────
P.push(product({
  slug: "atap-spandek", name: "Atap Spandek", category: "atap-penutup-atap", prefix: "SP", featured: true,
  description: "Atap spandek berlapis galvalum/warna. Dipotong sesuai panjang kebutuhan, dihitung per meter lari.",
  images: ["p-spandek-merah", "p-spandek-silver", "g-spandek-merah-tumpuk"],
  extraSpecs: [{ label: "Profil gelombang", value: "Trapesium" }, { label: "Pilihan warna", value: "Perak (galvalum), merah bata, biru, hijau (sesuai stok)" }],
  variants: [
    { size: "Per meter lari", thickness: 0.3, unit: "meter", price: 42000 },
    { size: "Per meter lari", thickness: 0.35, unit: "meter", price: 48000 },
    { size: "Per meter lari", thickness: 0.4, unit: "meter", price: 56000 },
  ],
}));
P.push(product({
  slug: "bondek", name: "Bondek (Floor Deck)", category: "atap-penutup-atap", prefix: "BD", featured: true,
  description: "Lantai baja gelombang sebagai bekisting dan tulangan pelat beton lantai. Dihitung per meter lari.",
  images: ["p-bondek", "g-bondek-berkarat", "g-bondek-galvanis"],
  extraSpecs: [{ label: "Lapisan", value: "Galvanis" }],
  variants: [
    { size: "Per meter lari", thickness: 0.75, unit: "meter", price: 95000 },
    { size: "Per meter lari", thickness: 1.0, unit: "meter", price: 118000 },
  ],
}));
P.push(product({
  slug: "seng-gelombang", name: "Seng Gelombang (BJLS)", category: "atap-penutup-atap", prefix: "SG",
  description: "Seng gelombang berlapis seng untuk atap bangunan sederhana, gudang, dan kandang.",
  variants: [
    { size: "BJLS 20 (lembar 0,8 × 1,8 m)", thickness: 0.2, length: 1.8, unit: "lembar", price: 58000 },
    { size: "BJLS 25 (lembar 0,8 × 1,8 m)", thickness: 0.25, length: 1.8, unit: "lembar", price: null },
  ],
}));
P.push(product({
  slug: "genteng-metal-pasir", name: "Genteng Metal Pasir", category: "atap-penutup-atap", prefix: "GM",
  description: "Genteng metal berlapis butiran pasir, tampilan menyerupai genteng keramik namun ringan.",
  images: ["g-genteng-metal-pasir"],
  extraSpecs: [{ label: "Pilihan warna", value: "Merah bata, hijau, abu-abu (sesuai stok)" }],
  variants: [
    { size: "Per lembar", thickness: 0.35, unit: "lembar", price: 62000 },
    { size: "Per lembar", thickness: 0.4, unit: "lembar", price: 69000 },
  ],
}));
P.push(product({
  slug: "atap-gelombang-transparan", name: "Atap Gelombang Transparan", category: "atap-penutup-atap", prefix: "AT",
  description: "Atap gelombang transparan untuk pencahayaan alami pada kanopi, carport, dan gudang.",
  images: ["p-atap-transparan"],
  variants: [
    { size: "Lembar 1,0 × 2,0 m", thickness: 0.8, length: 2, unit: "lembar", price: 85000 },
    { size: "Lembar 1,0 × 3,0 m", thickness: 0.8, length: 3, unit: "lembar", price: null },
  ],
}));

// ── 6. Aksesoris Atap ─────────────────────────────────────────────────────────
P.push(product({
  slug: "nok-spandek", name: "Nok Spandek", category: "aksesoris-atap", prefix: "NS",
  description: "Penutup bubungan atap spandek, tersedia warna menyesuaikan atap. Panjang 2 m.",
  images: ["p-nok-spandek"],
  variants: [
    { size: "Panjang 2 m", thickness: 0.3, length: 2, unit: "batang", price: 34000 },
    { size: "Panjang 2 m", thickness: 0.35, length: 2, unit: "batang", price: 39000 },
  ],
}));
P.push(product({
  slug: "nok-genteng-pasir", name: "Nok Genteng Pasir", category: "aksesoris-atap", prefix: "NG",
  description: "Nok untuk genteng metal pasir, menutup bubungan agar rapi dan kedap air.",
  images: ["p-nok-genteng-pasir"],
  variants: [{ size: "Per buah", unit: "buah", price: 28000 }],
}));
P.push(product({
  slug: "nok-translucent", name: "Nok Translucent", category: "aksesoris-atap", prefix: "NT",
  description: "Nok transparan/tembus cahaya untuk pasangan atap gelombang transparan.",
  variants: [{ size: "Panjang 2 m", length: 2, unit: "batang", price: null }],
}));
P.push(product({
  slug: "aluminium-foil", name: "Aluminium Foil (Alufoil)", category: "aksesoris-atap", prefix: "AF",
  description: "Lapisan aluminium foil di bawah atap untuk membantu mengurangi panas dan kondensasi.",
  images: ["p-aluminium-foil"],
  variants: [
    { size: "Roll 1 × 20 m", length: 20, unit: "roll", price: 295000 },
    { size: "Roll 1 × 30 m", length: 30, unit: "roll", price: 420000 },
  ],
}));
P.push(product({
  slug: "sekrup-self-drilling", name: "Sekrup Self Drilling (Roofing)", category: "aksesoris-atap", prefix: "SD", brand: "Profit",
  description: "Sekrup self drilling untuk memasang atap spandek dan baja ringan, tanpa perlu dibor awal.",
  images: ["p-sekrup-self-drilling"],
  variants: [
    { size: "12 × 20 mm (isi 500 pcs)", unit: "dus", price: 175000 },
    { size: "14 × 50 mm (isi 250 pcs)", unit: "dus", price: null },
  ],
}));

// ── 7. Perlengkapan Las ───────────────────────────────────────────────────────
P.push(product({
  slug: "kawat-las-elektroda", name: "Kawat Las (Elektroda)", category: "perlengkapan-las", prefix: "KL", brand: "Nikko Steel",
  description: "Kawat las elektroda untuk pengelasan baja konstruksi dan fabrikasi.",
  images: ["p-kawat-las"],
  extraSpecs: [{ label: "Tipe", value: "RD-260" }],
  variants: [
    { size: "Ø 2,6 mm", unit: "dus", price: 245000 },
    { size: "Ø 3,2 mm", unit: "dus", price: 238000 },
    { size: "Ø 4,0 mm", unit: "dus", price: null },
  ],
}));

writeFileSync(OUT, JSON.stringify(P, null, 2) + "\n");
const variantCount = P.reduce((n, p) => n + p.variants.length, 0);
const nullPrice = P.reduce((n, p) => n + p.variants.filter((v) => v.price === null).length, 0);
console.log(`Selesai: ${P.length} produk, ${variantCount} varian (${nullPrice} tanpa harga) -> ${OUT}`);
