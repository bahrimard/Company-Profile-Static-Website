// Peristiwa klik WhatsApp + rotasi nomor (nonaktif selama mode "primary").
import { pickNumber } from "../../lib/rotation.js";

/**
 * Setiap klik tombol WA memancarkan CustomEvent "inb:wa-click" di document.
 * TIDAK ada yang disimpan di sini (tanpa data pribadi, tanpa server). Fase 2/analitik dapat mendengarkan event ini.
 */
export function initWaEvents() {
  document.addEventListener("click", (e) => {
    const a = e.target instanceof Element ? e.target.closest("a[data-wa-source]") : null;
    if (!a) return;
    document.dispatchEvent(new CustomEvent("inb:wa-click", { detail: { source: a.dataset.waSource, product: a.dataset.product ?? null, sku: a.dataset.sku ?? null, page: location.pathname } }));
  });
}

export function initWaRotation() {
  const d = document.body.dataset;
  if (d.waMode !== "round-robin") return;
  let pool = [];
  try { pool = JSON.parse(d.waPool ?? "[]"); } catch { pool = []; }
  if (!Array.isArray(pool)) return;
  document.addEventListener("click", (e) => {
    const a = e.target instanceof Element ? e.target.closest('a[href^="https://wa.me/"]') : null;
    if (!a) return;
    let counter = 0;
    try { counter = Number.parseInt(localStorage.getItem("inb.wa.counter") ?? "0", 10) || 0; } catch { /* abaikan */ }
    const { number, nextCounter } = pickNumber({ mode: d.waMode, primary: d.waPrimary, pool, counter });
    if (!number) return;
    a.href = a.href.replace(/^https:\/\/wa\.me\/\d+/, `https://wa.me/${number}`);
    try { localStorage.setItem("inb.wa.counter", String(nextCounter)); } catch { /* abaikan */ }
  });
}
