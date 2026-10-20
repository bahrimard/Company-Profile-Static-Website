// Halaman Daftar Penawaran. Data localStorage dianggap tidak tepercaya: semua nilai dirender dengan textContent.
// Item divalidasi ulang terhadap /assets/products-index.json (hasil build) dan diberi tanda bila sudah tidak ada.
import { buildQuoteMessage, buildWaUrl } from "../../lib/wa.js";
import { MAX_QTY } from "../../lib/quote-store.js";
import { store } from "./store.js";
import { updateBadge } from "./badge.js";
import { toast } from "./toast.js";

const $ = (s, r = document) => r.querySelector(s);

async function loadIndex() {
  try {
    const res = await fetch("/assets/products-index.json", { credentials: "same-origin" });
    if (!res.ok) return null;
    const data = await res.json();
    return data && typeof data === "object" && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export async function init() {
  const root = $("[data-quote-root]");
  const panel = $("[data-quote-panel]", root);
  const emptyEl = $("[data-quote-empty]", root);
  const list = $("[data-quote-list]", root);
  const tpl = $("[data-quote-item-tpl]", root);
  const loc = $("[data-quote-location]", root);
  const note = $("[data-quote-note]", root);
  const send = $("[data-quote-send]", root);
  const copyBtn = $("[data-quote-copy]", root);
  const printBtn = $("[data-quote-print]", root);
  const clearBtn = $("[data-quote-clear]", root);
  const warn = $("[data-quote-warning]", root);
  const preview = $("[data-quote-preview]", root);
  const countEl = $("[data-quote-total]", root);
  const maxItems = Number.parseInt(root.dataset.maxItems ?? "30", 10) || 30;
  const maxChars = Number.parseInt(root.dataset.maxChars ?? "1500", 10) || 1500;
  const { waNumber, waIntro } = root.dataset;

  const index = await loadIndex();

  function info(sku) {
    const p = index?.[sku];
    if (!p) return { name: sku, variant: "", unit: "", missing: index !== null, stock: "" };
    return { name: p.name, variant: p.label, unit: p.unit, missing: false, stock: p.stock, url: p.url };
  }

  function messageItems() {
    return store.items().map((it) => ({ it, p: info(it.sku) })).filter(({ p }) => !p.missing).map(({ it, p }) => ({ name: p.name, variant: p.variant, qty: it.qty, unit: p.unit }));
  }

  function renderMessage() {
    const items = messageItems();
    const meta = { location: loc.value.trim(), note: note.value.trim() };
    const msg = buildQuoteMessage(items, { intro: waIntro, ...meta, maxChars });
    const full = buildQuoteMessage(items, { intro: waIntro, ...meta, maxChars: 100000 });
    preview.value = full.text;
    const url = buildWaUrl(waNumber, msg.text);
    // href selalu ada (tautan dapat di-crawl); saat daftar kosong cukup ditandai aria-disabled dan klik dicegah
    if (url && items.length) { send.href = url; send.removeAttribute("aria-disabled"); } else { send.setAttribute("aria-disabled", "true"); }
    warn.hidden = !msg.truncated;
    if (msg.truncated) warn.textContent = `Pesan terlalu panjang untuk dikirim sekaligus: hanya ${msg.included} item pertama yang masuk ke tombol WhatsApp. Tekan "Salin pesan lengkap", lalu tempel di WhatsApp.`;
    return full.text;
  }

  function render() {
    const items = store.items();
    list.replaceChildren();
    for (const it of items) {
      const p = info(it.sku);
      const li = tpl.content.firstElementChild.cloneNode(true);
      $("[data-name]", li).textContent = p.name;
      $("[data-variant]", li).textContent = p.variant ? `${p.variant} · kode ${it.sku}` : `Kode ${it.sku}`;
      $("[data-unit]", li).textContent = p.unit;
      const w = $("[data-warning]", li);
      if (p.missing) { w.textContent = "Produk/ukuran ini sudah tidak ada di katalog. Hapus dari daftar atau tanyakan penggantinya ke kami. (Tidak ikut dikirim.)"; w.hidden = false; }
      else if (p.stock === "habis") { w.textContent = "Stok sedang habis. Anda tetap bisa menanyakan ketersediaannya."; w.hidden = false; }
      const q = $("[data-qty]", li);
      q.value = String(it.qty);
      q.max = String(MAX_QTY);
      q.id = `qty-${it.sku}`;
      $("label", li).setAttribute("for", q.id);
      q.addEventListener("change", () => { store.setQty(it.sku, q.value); q.value = String(store.items().find((i) => i.sku === it.sku)?.qty ?? 1); renderMessage(); });
      $("[data-remove]", li).addEventListener("click", () => { store.remove(it.sku); updateBadge(); render(); toast("Item dihapus dari daftar."); });
      list.append(li);
    }
    const n = items.length;
    panel.hidden = n === 0;
    emptyEl.hidden = n !== 0;
    countEl.textContent = n ? `${n} dari maksimal ${maxItems} item` : "";
    updateBadge();
    renderMessage();
  }

  const meta = store.meta();
  loc.value = meta.location;
  note.value = meta.note;
  const saveMeta = () => { store.setMeta({ location: loc.value, note: note.value }); renderMessage(); };
  loc.addEventListener("input", saveMeta);
  note.addEventListener("input", saveMeta);

  send.addEventListener("click", (e) => { if (send.getAttribute("aria-disabled") === "true") e.preventDefault(); });
  copyBtn.addEventListener("click", async () => {
    const text = renderMessage();
    try { await navigator.clipboard.writeText(text); toast("Pesan lengkap disalin. Tempel di WhatsApp."); }
    catch { preview.closest("details").open = true; preview.select(); toast("Salin manual: pesan sudah dipilih, tekan Ctrl+C."); }
  });
  printBtn.addEventListener("click", () => window.print());
  clearBtn.addEventListener("click", () => { store.clear(); render(); toast("Daftar dikosongkan."); });
  window.addEventListener("storage", render);

  if (!store.persistent) {
    const n = $("[data-quote-nopersist]", root);
    if (n) n.hidden = false;
  }
  render();
}
