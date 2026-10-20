// Badge jumlah item Daftar Penawaran di header.
import { store } from "./store.js";

export function updateBadge() {
  const n = store.count();
  for (const el of document.querySelectorAll("[data-quote-count]")) {
    el.textContent = String(n);
    el.hidden = n === 0;
  }
  for (const link of document.querySelectorAll("[data-quote-link]")) {
    link.setAttribute("aria-label", n ? `Daftar Penawaran, ${n} item` : "Daftar Penawaran");
  }
}
