// Logika filter/cari/pagination katalog (murni, tanpa DOM).

export const STOCK_VALUES = ["tersedia", "inden", "habis"];

/** Huruf kecil, tanpa diakritik, spasi dirapikan. */
export function normalize(text) {
  return String(text ?? "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}

/** Baca & validasi parameter URL terhadap daftar putih (nilai asing diabaikan). */
export function parseFilters(search, categorySlugs) {
  const p = new URLSearchParams(search);
  const q = normalize((p.get("q") ?? "").slice(0, 60));
  const kategori = categorySlugs.includes(p.get("kategori")) ? p.get("kategori") : "";
  const stok = STOCK_VALUES.includes(p.get("stok")) ? p.get("stok") : "";
  const page = Math.max(1, Math.min(999, Number.parseInt(p.get("hal") ?? "1", 10) || 1));
  return { q, kategori, stok, page };
}

export function toQuery({ q, kategori, stok, page }) {
  const p = new URLSearchParams();
  if (q) p.set("q", q);
  if (kategori) p.set("kategori", kategori);
  if (stok) p.set("stok", stok);
  if (page > 1) p.set("hal", String(page));
  const s = p.toString();
  return s ? `?${s}` : "";
}

/** Semua kata pencarian harus ada di teks produk. */
export function matches(item, { q, kategori, stok }) {
  if (kategori && item.category !== kategori) return false;
  if (stok && item.stock !== stok) return false;
  if (q) {
    const hay = normalize(item.name);
    return q.split(" ").every((w) => hay.includes(w));
  }
  return true;
}

export function paginate(total, page, pageSize) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * pageSize;
  return { pages, current, start, end: Math.min(total, start + pageSize) };
}
