// Penyimpanan Daftar Penawaran di browser. Storage di-injeksi (localStorage) supaya bisa diuji.
// Semua data dari storage dianggap TIDAK TEPERCAYA: divalidasi ketat saat dibaca. Semua akses dibungkus try/catch.

export const QUOTE_KEY = "inb.quote.v1";
export const META_KEY = "inb.quote.meta.v1";
export const MAX_QTY = 99999;
const SKU_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,39}$/;

/** Bersihkan satu item mentah; kembalikan null bila tidak valid. */
export function sanitizeItem(raw) {
  if (!raw || typeof raw !== "object") return null;
  const sku = typeof raw.sku === "string" ? raw.sku.trim() : "";
  const qty = Number(raw.qty);
  if (!SKU_RE.test(sku) || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;
  return { sku, qty };
}

/** Pembuat store. `storage` boleh null/rusak: store tetap jalan di memori (persistent:false). */
export function createStore(storage, { maxItems = 30 } = {}) {
  let memory = [];
  let memoryMeta = { location: "", note: "" };
  let persistent = Boolean(storage);

  const read = (key) => {
    try {
      const v = storage?.getItem(key);
      return v === null || v === undefined ? null : v;
    } catch {
      persistent = false;
      return null;
    }
  };
  const write = (key, value) => {
    try {
      storage.setItem(key, value);
    } catch {
      persistent = false;
    }
  };

  function items() {
    if (!persistent) return memory.map((i) => ({ ...i })); // storage tidak ada/rusak: pakai memori
    const raw = read(QUOTE_KEY);
    if (raw === null) return persistent ? [] : memory.map((i) => ({ ...i }));
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const seen = new Set();
      const out = [];
      for (const r of parsed) {
        const it = sanitizeItem(r);
        if (it && !seen.has(it.sku)) { seen.add(it.sku); out.push(it); }
        if (out.length >= maxItems) break;
      }
      return out;
    } catch {
      return [];
    }
  }

  function save(list) {
    memory = list.map((i) => ({ ...i }));
    if (storage) write(QUOTE_KEY, JSON.stringify(list));
  }

  return {
    get persistent() { return persistent; },
    items,
    count: () => items().length,
    /** @returns {{ok:boolean, reason:'added'|'updated'|'limit'|'invalid', count:number}} */
    add(sku, qty = 1) {
      const candidate = sanitizeItem({ sku, qty });
      const list = items();
      if (!candidate) return { ok: false, reason: "invalid", count: list.length };
      const existing = list.find((i) => i.sku === candidate.sku);
      if (existing) {
        existing.qty = Math.min(MAX_QTY, existing.qty + candidate.qty);
        save(list);
        return { ok: true, reason: "updated", count: list.length };
      }
      if (list.length >= maxItems) return { ok: false, reason: "limit", count: list.length };
      list.push(candidate);
      save(list);
      return { ok: true, reason: "added", count: list.length };
    },
    setQty(sku, qty) {
      const list = items();
      const it = list.find((i) => i.sku === sku);
      const n = Math.floor(Number(qty));
      if (!it || !Number.isFinite(n)) return false;
      it.qty = Math.min(MAX_QTY, Math.max(1, n));
      save(list);
      return true;
    },
    remove(sku) {
      save(items().filter((i) => i.sku !== sku));
    },
    clear() {
      save([]);
    },
    meta() {
      const raw = read(META_KEY);
      if (raw === null) return { ...memoryMeta };
      try {
        const p = JSON.parse(raw);
        return { location: typeof p?.location === "string" ? p.location.slice(0, 100) : "", note: typeof p?.note === "string" ? p.note.slice(0, 300) : "" };
      } catch {
        return { location: "", note: "" };
      }
    },
    setMeta({ location = "", note = "" } = {}) {
      memoryMeta = { location: String(location).slice(0, 100), note: String(note).slice(0, 300) };
      if (storage) write(META_KEY, JSON.stringify(memoryMeta));
    },
  };
}
