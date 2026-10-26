import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Baca token langsung dari CSS sehingga tes tidak bisa "menyimpang" dari warna yang sungguh dipakai.
const css = readFileSync(new URL("../src/assets/css/main.css", import.meta.url), "utf8");
const token = (name) => {
  const m = new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`).exec(css);
  assert.ok(m, `token --color-${name} tidak ditemukan`);
  return m[1];
};

function luminance(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// [teks, latar, minimal, keterangan]
const PAIRS = [
  ["ink", "paper", 4.5, "teks isi di latar putih"],
  ["steel-600", "paper", 4.5, "teks sekunder di putih"],
  ["steel-600", "steel-50", 4.5, "teks sekunder di abu muda"],
  ["navy-700", "paper", 4.5, "judul navy di putih"],
  ["paper", "navy-700", 4.5, "teks putih di navy"],
  ["paper", "navy-900", 4.5, "teks putih di navy gelap"],
  ["steel-300", "navy-900", 4.5, "teks sekunder di navy gelap (footer)"],
  ["navy-900", "orange-500", 4.5, "teks tombol utama (navy gelap di oranye)"],
  ["navy-950", "orange-500", 4.5, "teks navy paling gelap di oranye"],
  ["orange-700", "paper", 4.5, "tautan/teks oranye di putih"],
  ["orange-700", "steel-50", 4.5, "teks oranye di abu muda"],
  ["orange-500", "navy-900", 3, "oranye sebagai grafis/ikon di navy gelap (non-teks)"],
  ["paper", "wa-600", 4.5, "teks putih di tombol WhatsApp"],
  ["paper", "wa-700", 4.5, "teks putih di tombol WhatsApp (hover)"],
  ["orange-500", "paper", 3, "oranye sebagai garis/ikon di putih (non-teks, >= 3:1)"],
  ["navy-950", "orange-400", 4.5, "teks tombol utama saat hover"],
  ["orange-400", "navy-900", 4.5, "teks eyebrow oranye di latar navy"],
  ["steel-300", "navy-950", 4.5, "teks banner demo"],
  ["paper", "navy-950", 4.5, "teks tebal banner demo"],
  ["ok-800", "ok-100", 4.5, "lencana stok tersedia"],
  ["warn-900", "warn-100", 4.5, "lencana stok inden / label demo"],
  ["steel-800", "steel-100", 4.5, "lencana stok habis dan chip spesifikasi"],
  ["navy-700", "navy-100", 4.5, "teks navigasi saat hover"],
  ["orange-700", "paper", 4.5, "tautan 'Baca selengkapnya' dan eyebrow di putih"],
  ["navy-950", "orange-500", 4.5, "teks pada pita CTA oranye"],
  ["ink", "paper", 4.5, "teks input formulir"],
  ["steel-600", "paper", 3, "batas input formulir (komponen UI >= 3:1)"],
  ["paper", "navy-950", 4.5, "teks toast"],
  ["ok-800", "ok-100", 4.5, "hasil cek area: dalam area"],
  ["warn-900", "warn-100", 4.5, "hasil cek area: luar area & peringatan"],
  // Restyle (Fase A): latar halaman baru (--color-bg) dan elemen baru
  ["ink", "bg", 4.5, "teks isi di latar halaman baru"],
  ["steel-600", "bg", 4.5, "teks sekunder di latar halaman baru"],
  ["navy-700", "bg", 4.5, "judul navy di latar halaman baru"],
  ["orange-700", "bg", 4.5, "eyebrow/tautan oranye di latar halaman baru"],
  ["steel-500", "paper", 3, "batas kolom pencarian (komponen UI >= 3:1)"],
  ["navy-700", "steel-100", 4.5, "tombol stepper jumlah"],
  ["paper", "navy-700", 4.5, "judul kolom tabel ukuran (putih di navy)"],
];

for (const [fg, bg, min, why] of PAIRS) {
  test(`kontras ${fg} / ${bg} >= ${min}:1 (${why})`, () => {
    const r = ratio(token(fg), token(bg));
    assert.ok(r >= min, `${fg} (${token(fg)}) di ${bg} (${token(bg)}) hanya ${r.toFixed(2)}:1, butuh ${min}:1`);
  });
}
