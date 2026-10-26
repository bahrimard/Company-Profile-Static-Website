// Halaman detail produk: input jumlah per ukuran, tautan WhatsApp mengikuti jumlah, tombol "Tambah ke Daftar".
import { buildWaUrl, fillTemplate } from "../../lib/wa.js";
import { MAX_QTY } from "../../lib/quote-store.js";
import { store } from "./store.js";
import { updateBadge } from "./badge.js";
import { toast } from "./toast.js";

const clampQty = (raw) => {
  const n = Math.floor(Number(String(raw).replace(",", ".")));
  return Number.isFinite(n) ? Math.min(MAX_QTY, Math.max(1, n)) : 1;
};

export function init() {
  const table = document.querySelector("[data-variants]");
  if (!table) return;
  const { waNumber, waTemplate, productName, productUrl } = table.dataset;

  for (const row of table.querySelectorAll("tr[data-sku]")) {
    for (const el of row.querySelectorAll(".js-only")) el.hidden = false;
    const qtyInput = row.querySelector("[data-qty]");
    const wa = row.querySelector('a[data-wa-source="produk"]');
    const add = row.querySelector("[data-quote-add]");

    const refresh = () => {
      const qty = clampQty(qtyInput.value);
      const msg = fillTemplate(waTemplate, { produk: productName, varian: row.dataset.variantLabel, jumlah: qty, satuan: row.dataset.unit, url: productUrl });
      const url = buildWaUrl(waNumber, msg);
      if (url) wa.href = url;
    };
    const step = (delta) => { qtyInput.value = String(clampQty(clampQty(qtyInput.value) + delta)); refresh(); };
    row.querySelector("[data-qty-dec]")?.addEventListener("click", () => step(-1));
    row.querySelector("[data-qty-inc]")?.addEventListener("click", () => step(1));
    qtyInput.addEventListener("input", refresh);
    qtyInput.addEventListener("change", () => { qtyInput.value = String(clampQty(qtyInput.value)); refresh(); });

    add.addEventListener("click", () => {
      const qty = clampQty(qtyInput.value);
      const r = store.add(row.dataset.sku, qty);
      updateBadge();
      if (r.reason === "limit") toast(`Daftar Penawaran penuh (maksimal ${document.body.dataset.quoteMax ?? 30} item). Kirim dulu daftar yang ada, lalu buat daftar baru.`);
      else if (!r.ok) toast("Item tidak dapat ditambahkan.");
      else toast(`${r.reason === "updated" ? "Jumlah diperbarui" : "Ditambahkan"} di Daftar Penawaran (${r.count} item).${store.persistent ? "" : " Penyimpanan browser nonaktif: daftar hanya bertahan selama halaman ini terbuka."}`);
    });
  }
}
