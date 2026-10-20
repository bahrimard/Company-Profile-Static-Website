// Satu instance store Daftar Penawaran untuk seluruh halaman. localStorage dibungkus try/catch.
import { createStore } from "../../lib/quote-store.js";

function safeStorage() {
  try {
    const s = window.localStorage;
    const probe = "__inb_probe__";
    s.setItem(probe, "1");
    s.removeItem(probe);
    return s;
  } catch {
    return null; // mode privat / data situs diblokir -> store jalan di memori
  }
}

const max = Number.parseInt(document.body.dataset.quoteMax ?? "30", 10) || 30;
export const store = createStore(safeStorage(), { maxItems: max });
export const MAX_ITEMS = max;
